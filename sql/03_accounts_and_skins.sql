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

-- 1. Extend players table with account credentials & first-login skin flag
ALTER TABLE players
    ADD COLUMN IF NOT EXISTS username            VARCHAR(64),
    ADD COLUMN IF NOT EXISTS mssv                VARCHAR(32),
    ADD COLUMN IF NOT EXISTS password_hash       TEXT,
    ADD COLUMN IF NOT EXISTS first_login_done    BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS default_course_slug VARCHAR(64);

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

-- 3. Secure Login RPC (verifies bcrypt server-side; NEVER exposes password_hash to client!)
CREATE OR REPLACE FUNCTION fn_login_player(
    p_username TEXT,
    p_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $fn_login$
DECLARE
    v_ident  TEXT := LOWER(TRIM(COALESCE(p_username, '')));
    v_player players%ROWTYPE;
    v_enrolls JSONB;
BEGIN
    IF v_ident = '' OR COALESCE(p_password, '') = '' THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu!');
    END IF;

    SELECT * INTO v_player
    FROM players
    WHERE LOWER(username) = v_ident
       OR LOWER(handle) = v_ident
       OR mssv = TRIM(COALESCE(p_username, ''))
    LIMIT 1;

    IF NOT FOUND OR v_player.password_hash IS NULL THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Tài khoản không tồn tại! (Dùng: thong, hai, bao, kien hoặc MSSV)');
    END IF;

    IF crypt(p_password, v_player.password_hash) <> v_player.password_hash THEN
        RETURN jsonb_build_object('ok', FALSE, 'error', 'Sai mật khẩu! Vui lòng kiểm tra lại.');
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

-- Grant RPC execution to public game clients (players table remains RLS-protected!)
GRANT EXECUTE ON FUNCTION fn_login_player(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_save_player_skin(TEXT, TEXT, JSONB, BOOLEAN) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_change_password(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_load_player_cloud(TEXT) TO anon, authenticated;
