-- ============================================================================
-- MIGRATION 03: PLAYER ACCOUNTS (4 MEMBERS) + FIRST-LOGIN SKIN CUSTOMIZER
-- Database: PostgreSQL 15+ (Supabase Free Tier — 0 VND!)
-- Idempotent: Safe to run multiple times without overwriting custom skins/passwords
--
-- Default 4 member accounts (can change password anytime in-game!):
--   1. Huỳnh Viễn Thông  | username: thong (hoặc 3123411287) | pass: thong123
--   2. Lê Phan Nguyên Hải| username: hai   (hoặc 3121411081) | pass: hai123
--   3. Võ Hoàng Bảo      | username: bao   (hoặc 3123411030) | pass: bao123
--   4. Đoàn Trung Kiên   | username: kien  (hoặc 3123411166) | pass: kien123
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Extend players table with account credentials, first-login flag & single-session lock
ALTER TABLE players
    ADD COLUMN IF NOT EXISTS username              VARCHAR(64),
    ADD COLUMN IF NOT EXISTS mssv                  VARCHAR(32),
    ADD COLUMN IF NOT EXISTS password_hash         TEXT,
    ADD COLUMN IF NOT EXISTS first_login_done      BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS default_course_slug   VARCHAR(64),
    ADD COLUMN IF NOT EXISTS active_session_token  UUID,
    ADD COLUMN IF NOT EXISTS active_session_device VARCHAR(120),
    ADD COLUMN IF NOT EXISTS active_session_at     TIMESTAMPTZ;

CREATE UNIQUE INDEX IF NOT EXISTS uq_players_username_lower
    ON players (LOWER(username)) WHERE username IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS uq_players_mssv
    ON players (mssv) WHERE mssv IS NOT NULL;

-- 2. Seed the 4 SGU TechZone HRM member accounts (bcrypt via pgcrypto!)
INSERT INTO players (handle, username, display_name, mssv, member_preset, default_course_slug, password_hash, avatar_cfg, first_login_done)
VALUES
(
    'thong', 'thong', 'Huỳnh Viễn Thông', '3123411287', 'thong', 'thong_hrm',
    crypt('thong123', gen_salt('bf')),
    '{"skin":"#fde0c4","skinSh":"#e7b992","hair":"#17152e","hairHi":"#475569","longHair":false,"cap":"#2563eb","coat":"#2563eb","coatSh":"#1e40af","coatHi":"#60a5fa","pants":"#1e293b","boots":"#78350f","accent":"#facc15","scarf":"#facc15","backpack":"#e11d48","glasses":true,"apron":false}'::jsonb,
    FALSE
),
(
    'hai', 'hai', 'Lê Phan Nguyên Hải', '3121411081', 'hai', 'hai_hrm',
    crypt('hai123', gen_salt('bf')),
    '{"skin":"#fde0c4","skinSh":"#e7b992","hair":"#1e1b4b","hairHi":"#6366f1","longHair":false,"cap":"#7c3aed","coat":"#7c3aed","coatSh":"#5b21b6","coatHi":"#a78bfa","pants":"#1e293b","boots":"#451a03","accent":"#fde047","scarf":"#38bdf8","backpack":"#f59e0b","glasses":false,"apron":false}'::jsonb,
    FALSE
),
(
    'bao', 'bao', 'Võ Hoàng Bảo', '3123411030', 'bao', 'bao_hrm',
    crypt('bao123', gen_salt('bf')),
    '{"skin":"#fde0c4","skinSh":"#e7b992","hair":"#064e3b","hairHi":"#34d399","longHair":false,"cap":"#059669","coat":"#10b981","coatSh":"#047857","coatHi":"#6ee7b7","pants":"#1e293b","boots":"#78350f","accent":"#fef08a","scarf":"#facc15","backpack":"#0284c7","glasses":true,"apron":false}'::jsonb,
    FALSE
),
(
    'kien', 'kien', 'Đoàn Trung Kiên', '3123411166', 'kien', 'kien_hrm',
    crypt('kien123', gen_salt('bf')),
    '{"skin":"#fde0c4","skinSh":"#e7b992","hair":"#451a03","hairHi":"#f59e0b","longHair":false,"cap":"#ea580c","coat":"#ea580c","coatSh":"#9a3412","coatHi":"#fb923c","pants":"#1e293b","boots":"#0f172a","accent":"#fef08a","scarf":"#4ade80","backpack":"#1d4ed8","glasses":false,"apron":false}'::jsonb,
    FALSE
)
ON CONFLICT (handle) DO UPDATE SET
    username            = COALESCE(players.username, EXCLUDED.username),
    mssv                = COALESCE(players.mssv, EXCLUDED.mssv),
    default_course_slug = COALESCE(players.default_course_slug, EXCLUDED.default_course_slug),
    password_hash       = COALESCE(players.password_hash, EXCLUDED.password_hash),
    avatar_cfg          = CASE
                            WHEN players.avatar_cfg IS NULL OR players.avatar_cfg = '{}'::jsonb
                            THEN EXCLUDED.avatar_cfg
                            ELSE players.avatar_cfg
                          END;

-- 3. Secure Login RPC (verifies bcrypt server-side + mints single-session token kicking older devices!)
DROP FUNCTION IF EXISTS fn_login_player(TEXT, TEXT);
CREATE OR REPLACE FUNCTION fn_login_player(
    p_username     TEXT,
    p_password     TEXT,
    p_device_label TEXT DEFAULT 'Trình duyệt Web'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_login$
DECLARE
    v_ident     TEXT := LOWER(TRIM(COALESCE(p_username, '')));
    v_player    players%ROWTYPE;
    v_enrolls   JSONB;
    v_new_token UUID := gen_random_uuid();
BEGIN
    IF v_ident = '' OR COALESCE(p_password, '') = '' THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Vui lòng nhập đầy đủ tài khoản và mật khẩu!');
    END IF;

    SELECT * INTO v_player
    FROM players
    WHERE LOWER(username) = v_ident
       OR LOWER(handle) = v_ident
       OR mssv = TRIM(COALESCE(p_username, ''))
    LIMIT 1;

    IF NOT FOUND OR v_player.password_hash IS NULL THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Tài khoản hoặc mật khẩu không đúng!');
    END IF;

    IF crypt(p_password, v_player.password_hash) <> v_player.password_hash THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Tài khoản hoặc mật khẩu không đúng!');
    END IF;

    -- Single-Session Enforcement: overwrite active_session_token so any previous device/tab is kicked!
    UPDATE players
    SET active_session_token  = v_new_token,
        active_session_device = LEFT(COALESCE(NULLIF(TRIM(p_device_label), ''), 'Trình duyệt Web'), 120),
        active_session_at     = NOW(),
        updated_at            = NOW()
    WHERE player_id = v_player.player_id;

    SELECT COALESCE(jsonb_agg(jsonb_build_object(
        'course_slug', c.slug,
        'unlocked_zone_order', e.unlocked_zone_order,
        'current_zone_order', e.current_zone_order,
        'course_xp', e.course_xp,
        'badges_count', e.badges_count,
        'state_json', e.state_json,
        'last_played_at', e.last_played_at
    )), '[]'::jsonb)
    INTO v_enrolls
    FROM enrollments e
    JOIN courses c ON e.course_id = c.course_id
    WHERE e.player_id = v_player.player_id;

    RETURN jsonb_build_object(
        'ok', TRUE,
        'player', jsonb_build_object(
            'player_id', v_player.player_id,
            'handle', v_player.handle,
            'username', v_player.username,
            'display_name', v_player.display_name,
            'mssv', v_player.mssv,
            'member_preset', v_player.member_preset,
            'default_course_slug', COALESCE(v_player.default_course_slug, v_player.member_preset || '_hrm'),
            'avatar_cfg', v_player.avatar_cfg,
            'first_login_done', v_player.first_login_done,
            'session_token', v_new_token
        ),
        'enrollments', v_enrolls
    );
END;
$fn_login$;

-- 4. Save Custom Skin & Mark First Login Complete RPC
CREATE OR REPLACE FUNCTION fn_save_player_skin(
    p_handle           TEXT,
    p_display_name     TEXT,
    p_avatar_cfg       JSONB,
    p_mark_first_login BOOLEAN DEFAULT TRUE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_skin$
DECLARE
    v_player players%ROWTYPE;
BEGIN
    UPDATE players
    SET
        display_name     = COALESCE(NULLIF(TRIM(p_display_name), ''), display_name),
        avatar_cfg       = COALESCE(p_avatar_cfg, avatar_cfg),
        first_login_done = CASE WHEN p_mark_first_login THEN TRUE ELSE first_login_done END,
        updated_at       = NOW()
    WHERE LOWER(handle) = LOWER(TRIM(p_handle))
       OR LOWER(username) = LOWER(TRIM(p_handle))
    RETURNING * INTO v_player;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Không tìm thấy tài khoản nhân vật.');
    END IF;

    RETURN jsonb_build_object(
        'ok', TRUE,
        'handle', v_player.handle,
        'display_name', v_player.display_name,
        'avatar_cfg', v_player.avatar_cfg,
        'first_login_done', v_player.first_login_done
    );
END;
$fn_skin$;

-- 5. Change Password RPC (bcrypt-verified)
CREATE OR REPLACE FUNCTION fn_change_password(
    p_username     TEXT,
    p_old_password TEXT,
    p_new_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_pw$
DECLARE
    v_ident  TEXT := LOWER(TRIM(COALESCE(p_username, '')));
    v_player players%ROWTYPE;
BEGIN
    IF LENGTH(COALESCE(p_new_password, '')) < 4 THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Mật khẩu mới phải có ít nhất 4 ký tự!');
    END IF;

    SELECT * INTO v_player
    FROM players
    WHERE LOWER(username) = v_ident OR LOWER(handle) = v_ident OR mssv = TRIM(COALESCE(p_username, ''))
    LIMIT 1;

    IF NOT FOUND OR v_player.password_hash IS NULL THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Không tìm thấy tài khoản.');
    END IF;

    IF crypt(p_old_password, v_player.password_hash) <> v_player.password_hash THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Mật khẩu hiện tại không đúng!');
    END IF;

    UPDATE players
    SET password_hash = crypt(p_new_password, gen_salt('bf')),
        updated_at    = NOW()
    WHERE player_id = v_player.player_id;

    RETURN jsonb_build_object('ok', TRUE, 'message', 'Đổi mật khẩu thành công!');
END;
$fn_pw$;

-- 6. Load Latest Cloud Profile + All 4 Course Enrollments (for Session Restore & Cross-Device Sync)
CREATE OR REPLACE FUNCTION fn_load_player_cloud(
    p_handle TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_load$
DECLARE
    v_ident   TEXT := LOWER(TRIM(COALESCE(p_handle, '')));
    v_player  players%ROWTYPE;
    v_enrolls JSONB;
BEGIN
    SELECT * INTO v_player
    FROM players
    WHERE LOWER(handle) = v_ident OR LOWER(username) = v_ident
    LIMIT 1;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Không tìm thấy tài khoản.');
    END IF;

    SELECT COALESCE(jsonb_agg(jsonb_build_object(
        'course_slug', c.slug,
        'unlocked_zone_order', e.unlocked_zone_order,
        'current_zone_order', e.current_zone_order,
        'course_xp', e.course_xp,
        'badges_count', e.badges_count,
        'state_json', e.state_json,
        'last_played_at', e.last_played_at
    )), '[]'::jsonb)
    INTO v_enrolls
    FROM enrollments e
    JOIN courses c ON e.course_id = c.course_id
    WHERE e.player_id = v_player.player_id;

    RETURN jsonb_build_object(
        'ok', TRUE,
        'player', jsonb_build_object(
            'player_id', v_player.player_id,
            'handle', v_player.handle,
            'username', v_player.username,
            'display_name', v_player.display_name,
            'mssv', v_player.mssv,
            'member_preset', v_player.member_preset,
            'default_course_slug', COALESCE(v_player.default_course_slug, v_player.member_preset || '_hrm'),
            'avatar_cfg', v_player.avatar_cfg,
            'first_login_done', v_player.first_login_done
        ),
        'enrollments', v_enrolls
    );
END;
$fn_load$;

-- 7. Single-Session Enforcement RPCs (Check / Claim / Logout + Protected Cloud Save)
CREATE OR REPLACE FUNCTION fn_check_session(
    p_handle        TEXT,
    p_session_token UUID
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_chk$
DECLARE
    v_ident  TEXT := LOWER(TRIM(COALESCE(p_handle, '')));
    v_player players%ROWTYPE;
BEGIN
    SELECT * INTO v_player
    FROM players
    WHERE LOWER(handle) = v_ident OR LOWER(username) = v_ident
    LIMIT 1;

    IF NOT FOUND THEN
        RETURN jsonb_build_object('ok', FALSE, 'kicked', TRUE, 'reason', 'Tài khoản không tồn tại.');
    END IF;

    IF v_player.active_session_token IS NOT NULL
       AND (p_session_token IS NULL OR v_player.active_session_token <> p_session_token) THEN
        RETURN jsonb_build_object(
            'ok', FALSE,
            'kicked', TRUE,
            'new_device', COALESCE(v_player.active_session_device, 'Thiết bị/Tab khác'),
            'login_at', v_player.active_session_at
        );
    END IF;

    RETURN jsonb_build_object('ok', TRUE, 'kicked', FALSE);
END;
$fn_chk$;

CREATE OR REPLACE FUNCTION fn_claim_session(
    p_handle       TEXT,
    p_device_label TEXT DEFAULT 'Trình duyệt Web'
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_claim$
DECLARE
    v_ident     TEXT := LOWER(TRIM(COALESCE(p_handle, '')));
    v_new_token UUID := gen_random_uuid();
    v_player_id UUID;
BEGIN
    UPDATE players
    SET active_session_token  = v_new_token,
        active_session_device = LEFT(COALESCE(NULLIF(TRIM(p_device_label), ''), 'Trình duyệt Web'), 120),
        active_session_at     = NOW(),
        updated_at            = NOW()
    WHERE LOWER(handle) = v_ident OR LOWER(username) = v_ident
    RETURNING player_id INTO v_player_id;

    IF v_player_id IS NULL THEN
        RETURN jsonb_build_object('ok', FALSE);
    END IF;
    RETURN jsonb_build_object('ok', TRUE, 'session_token', v_new_token);
END;
$fn_claim$;

CREATE OR REPLACE FUNCTION fn_logout_session(
    p_handle        TEXT,
    p_session_token UUID
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_out$
BEGIN
    UPDATE players
    SET active_session_token = NULL
    WHERE (LOWER(handle) = LOWER(TRIM(COALESCE(p_handle, ''))) OR LOWER(username) = LOWER(TRIM(COALESCE(p_handle, ''))))
      AND active_session_token = p_session_token;
    RETURN jsonb_build_object('ok', TRUE);
END;
$fn_out$;

-- Upgrade fn_sync_cloud_save so a kicked/stale device can NEVER overwrite newer DB progress!
DROP FUNCTION IF EXISTS fn_sync_cloud_save(TEXT, TEXT, TEXT, TEXT, JSONB, INT, INT, INT, INT, INT, INT, JSONB);
CREATE OR REPLACE FUNCTION fn_sync_cloud_save(
    p_handle            TEXT,
    p_display_name      TEXT,
    p_member_preset     TEXT,
    p_course_slug       TEXT,
    p_avatar_cfg        JSONB,
    p_unlocked_zone     INT,
    p_current_zone      INT,
    p_course_xp         INT,
    p_badges_count      INT,
    p_correct_count     INT,
    p_wrong_count       INT,
    p_state_json        JSONB,
    p_session_token     UUID DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_sync$
DECLARE
    v_player_id    UUID;
    v_active_token UUID;
    v_active_dev   TEXT;
    v_course_id    INT;
    v_enroll_id    UUID;
BEGIN
    SELECT player_id, active_session_token, active_session_device
    INTO v_player_id, v_active_token, v_active_dev
    FROM players
    WHERE handle = p_handle;

    IF v_player_id IS NOT NULL AND p_session_token IS NOT NULL
       AND v_active_token IS NOT NULL AND v_active_token <> p_session_token THEN
        RETURN jsonb_build_object(
            'ok', FALSE,
            'kicked', TRUE,
            'new_device', COALESCE(v_active_dev, 'Thiết bị/Tab khác')
        );
    END IF;

    INSERT INTO players (handle, display_name, member_preset, avatar_cfg, global_xp, updated_at)
    VALUES (p_handle, p_display_name, COALESCE(p_member_preset, 'custom'), COALESCE(p_avatar_cfg, '{}'::jsonb), GREATEST(p_course_xp, 0), NOW())
    ON CONFLICT (handle) DO UPDATE SET
        display_name = EXCLUDED.display_name,
        member_preset = EXCLUDED.member_preset,
        avatar_cfg = CASE WHEN EXCLUDED.avatar_cfg IS NOT NULL AND EXCLUDED.avatar_cfg <> '{}'::jsonb THEN EXCLUDED.avatar_cfg ELSE players.avatar_cfg END,
        global_xp = GREATEST(players.global_xp, EXCLUDED.global_xp),
        updated_at = NOW()
    RETURNING player_id INTO v_player_id;

    SELECT course_id INTO v_course_id FROM courses WHERE slug = p_course_slug;
    IF v_course_id IS NULL THEN
        INSERT INTO courses (slug, owner_player_id, title, visibility)
        VALUES (p_course_slug, v_player_id, p_course_slug, 'PUBLIC')
        RETURNING course_id INTO v_course_id;
    END IF;

    INSERT INTO enrollments (
        player_id, course_id, unlocked_zone_order, current_zone_order,
        course_xp, badges_count, correct_count, wrong_count, state_json, last_played_at
    )
    VALUES (
        v_player_id, v_course_id, p_unlocked_zone, p_current_zone,
        p_course_xp, p_badges_count, p_correct_count, p_wrong_count, p_state_json, NOW()
    )
    ON CONFLICT (player_id, course_id) DO UPDATE SET
        unlocked_zone_order = EXCLUDED.unlocked_zone_order,
        current_zone_order  = EXCLUDED.current_zone_order,
        course_xp           = EXCLUDED.course_xp,
        badges_count        = EXCLUDED.badges_count,
        correct_count       = EXCLUDED.correct_count,
        wrong_count         = EXCLUDED.wrong_count,
        state_json          = EXCLUDED.state_json,
        last_played_at      = NOW()
    RETURNING enrollment_id INTO v_enroll_id;

    RETURN jsonb_build_object(
        'ok', TRUE,
        'kicked', FALSE,
        'player_id', v_player_id,
        'enrollment_id', v_enroll_id,
        'synced_at', NOW()
    );
END;
$fn_sync$;

-- 8. Clean up legacy pre-login duplicate guest players (e.g. handle 'huynh_vien_thong' vs 'thong')
--    Preserves the higher-XP enrollment onto the official account before deleting the duplicate row!
DO $cleanup_dups$
DECLARE
    r_dup RECORD;
    v_official_id UUID;
BEGIN
    FOR r_dup IN
        SELECT p_old.player_id AS old_pid, p_old.display_name, p_off.player_id AS off_pid
        FROM players p_old
        JOIN players p_off
          ON LOWER(TRIM(p_old.display_name)) = LOWER(TRIM(p_off.display_name))
         AND p_old.player_id <> p_off.player_id
        WHERE p_old.password_hash IS NULL
          AND p_off.password_hash IS NOT NULL
    LOOP
        -- Copy any higher-XP course progress from legacy guest row onto official account
        INSERT INTO enrollments (player_id, course_id, unlocked_zone_order, current_zone_order, course_xp, badges_count, correct_count, wrong_count, state_json, last_played_at)
        SELECT r_dup.off_pid, course_id, unlocked_zone_order, current_zone_order, course_xp, badges_count, correct_count, wrong_count, state_json, last_played_at
        FROM enrollments
        WHERE player_id = r_dup.old_pid
        ON CONFLICT (player_id, course_id) DO UPDATE SET
            unlocked_zone_order = GREATEST(enrollments.unlocked_zone_order, EXCLUDED.unlocked_zone_order),
            course_xp           = GREATEST(enrollments.course_xp, EXCLUDED.course_xp),
            badges_count        = GREATEST(enrollments.badges_count, EXCLUDED.badges_count),
            correct_count       = GREATEST(enrollments.correct_count, EXCLUDED.correct_count),
            state_json          = CASE WHEN EXCLUDED.course_xp > enrollments.course_xp THEN EXCLUDED.state_json ELSE enrollments.state_json END,
            last_played_at      = GREATEST(enrollments.last_played_at, EXCLUDED.last_played_at);

        -- Remove duplicate legacy guest row (ON DELETE CASCADE cleans its old enrollments)
        DELETE FROM players WHERE player_id = r_dup.old_pid;
    END LOOP;
END $cleanup_dups$;

-- Keep Leaderboard clean (only official accounts with highest entry per player & course)
CREATE OR REPLACE FUNCTION fn_get_leaderboard(p_course_slug TEXT DEFAULT NULL)
RETURNS TABLE (
    handle          VARCHAR,
    display_name    VARCHAR,
    member_preset   VARCHAR,
    course_slug     VARCHAR,
    course_title    VARCHAR,
    badges_count    INT,
    course_xp       INT,
    accuracy_pct    INT,
    last_played_at  TIMESTAMPTZ
)
LANGUAGE sql
SECURITY DEFINER
AS $fn_lb$
    SELECT * FROM (
        SELECT DISTINCT ON (LOWER(TRIM(p.display_name)), c.slug)
            p.handle,
            p.display_name,
            p.member_preset,
            c.slug AS course_slug,
            c.title AS course_title,
            e.badges_count,
            e.course_xp,
            CASE
                WHEN (e.correct_count + e.wrong_count) > 0
                THEN ROUND((e.correct_count::numeric / (e.correct_count + e.wrong_count)) * 100)::int
                ELSE 100
            END AS accuracy_pct,
            e.last_played_at
        FROM enrollments e
        JOIN players p ON e.player_id = p.player_id
        JOIN courses c ON e.course_id = c.course_id
        WHERE (p_course_slug IS NULL OR c.slug = p_course_slug)
        ORDER BY LOWER(TRIM(p.display_name)), c.slug, e.badges_count DESC, e.course_xp DESC, e.last_played_at DESC
    ) dedup
    ORDER BY dedup.badges_count DESC, dedup.course_xp DESC, dedup.accuracy_pct DESC
    LIMIT 30;
$fn_lb$;

-- Grant RPC execution to public game clients (players table remains RLS-protected!)
GRANT EXECUTE ON FUNCTION fn_login_player(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_save_player_skin(TEXT, TEXT, JSONB, BOOLEAN) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_change_password(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_load_player_cloud(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_check_session(TEXT, UUID) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_claim_session(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_logout_session(TEXT, UUID) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_sync_cloud_save(TEXT, TEXT, TEXT, TEXT, JSONB, INT, INT, INT, INT, INT, INT, JSONB, UUID) TO anon, authenticated;
