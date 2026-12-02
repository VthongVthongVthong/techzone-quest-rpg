-- ============================================================================
-- TECHZONE QUEST ONLINE — MULTI-TENANT EDUCATIONAL PIXEL RPG PLATFORM SCHEMA
-- Database: PostgreSQL 15+ (Supabase Free Tier — 0 VND!)
-- Design: 3NF normalized core + JSONB configs + RLS + Anti-Cheat Answer RPC
--
-- IMPORTANT: Run this on a DEDICATED free Supabase project for the game.
-- DO NOT run on the production/capstone HRM database!
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PLAYERS (Shared character profile across all courses & rooms)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS players (
    player_id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    handle          VARCHAR(64) NOT NULL UNIQUE,
    display_name    VARCHAR(100) NOT NULL,
    member_preset   VARCHAR(32) DEFAULT 'custom', -- 'thong' | 'hai' | 'bao' | 'kien' | 'custom'
    avatar_cfg      JSONB NOT NULL DEFAULT '{}'::jsonb,
    global_coins    INT NOT NULL DEFAULT 120 CHECK (global_coins >= 0),
    global_xp       INT NOT NULL DEFAULT 0 CHECK (global_xp >= 0),
    items           JSONB NOT NULL DEFAULT '{"heal":1,"hint":1,"shield":1}'::jsonb,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. MAP TEMPLATES (Reusable 16-bit pixel biomes so new courses need 0 redraw)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS map_templates (
    template_id     SERIAL PRIMARY KEY,
    slug            VARCHAR(64) NOT NULL UNIQUE,
    biome           VARCHAR(32) NOT NULL, -- 'village','cave','cyber','autumn','snow','final'
    cols            INT NOT NULL DEFAULT 36,
    rows            INT NOT NULL DEFAULT 22,
    layout          JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- ----------------------------------------------------------------------------
-- 3. COURSES (Each player can own unlimited subjects/projects + share/fork!)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS courses (
    course_id               SERIAL PRIMARY KEY,
    slug                    VARCHAR(64) NOT NULL UNIQUE,
    owner_player_id         UUID REFERENCES players(player_id) ON DELETE SET NULL,
    title                   VARCHAR(160) NOT NULL,
    member_name             VARCHAR(100),
    mssv                    VARCHAR(32),
    subject_tag             VARCHAR(64) NOT NULL DEFAULT 'SGU-HRM',
    description             TEXT,
    visibility              VARCHAR(20) NOT NULL DEFAULT 'PUBLIC'
                            CHECK (visibility IN ('PRIVATE', 'UNLISTED', 'PUBLIC')),
    invite_code             VARCHAR(32) UNIQUE,
    forked_from_course_id   INT REFERENCES courses(course_id) ON DELETE SET NULL,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS course_members (
    course_id       INT NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
    player_id       UUID NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
    role            VARCHAR(20) NOT NULL DEFAULT 'STUDENT'
                    CHECK (role IN ('OWNER', 'EDITOR', 'STUDENT')),
    joined_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (course_id, player_id)
);

-- ----------------------------------------------------------------------------
-- 4. ZONES, NPCS, WILD SPECIES & KNOWLEDGE DOCS (Zone-gated curriculum!)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS zones (
    zone_id             SERIAL PRIMARY KEY,
    course_id           INT NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
    zone_order          INT NOT NULL CHECK (zone_order BETWEEN 1 AND 20),
    code                VARCHAR(32) NOT NULL,
    name                VARCHAR(120) NOT NULL,
    badge_name          VARCHAR(64) NOT NULL,
    biome               VARCHAR(32) NOT NULL DEFAULT 'village',
    map_template_id     INT REFERENCES map_templates(template_id) ON DELETE SET NULL,
    required_wild_wins  INT NOT NULL DEFAULT 5 CHECK (required_wild_wins >= 1),
    story_chapter       VARCHAR(160),
    story_crisis        TEXT,
    story_why_wild      TEXT,
    story_why_boss      TEXT,
    boss_name           VARCHAR(120) NOT NULL,
    boss_sprite         VARCHAR(32) NOT NULL DEFAULT 'ghost',
    boss_taunt          TEXT,
    boss_reward_coins   INT NOT NULL DEFAULT 100,
    boss_reward_xp      INT NOT NULL DEFAULT 120,
    UNIQUE (course_id, zone_order)
);

CREATE TABLE IF NOT EXISTS npcs (
    npc_id          SERIAL PRIMARY KEY,
    zone_id         INT NOT NULL REFERENCES zones(zone_id) ON DELETE CASCADE,
    npc_key         VARCHAR(64) NOT NULL,
    name            VARCHAR(100) NOT NULL,
    is_shop         BOOLEAN NOT NULL DEFAULT FALSE,
    pos_x           INT NOT NULL DEFAULT 10,
    pos_y           INT NOT NULL DEFAULT 7,
    sprite_cfg      JSONB NOT NULL DEFAULT '{}'::jsonb,
    intro_text      TEXT,
    knowledge_title VARCHAR(180),
    knowledge_html  TEXT,
    UNIQUE (zone_id, npc_key)
);

CREATE TABLE IF NOT EXISTS wild_species (
    species_id      SERIAL PRIMARY KEY,
    zone_id         INT NOT NULL REFERENCES zones(zone_id) ON DELETE CASCADE,
    name            VARCHAR(100) NOT NULL,
    sprite_key      VARCHAR(40) NOT NULL,
    rarity_tag      VARCHAR(32) NOT NULL DEFAULT 'Phổ biến'
);

CREATE TABLE IF NOT EXISTS knowledge_docs (
    doc_id              SERIAL PRIMARY KEY,
    zone_id             INT NOT NULL REFERENCES zones(zone_id) ON DELETE CASCADE,
    slug                VARCHAR(80) NOT NULL,
    title               VARCHAR(160) NOT NULL,
    file_path           VARCHAR(255),
    tag                 VARCHAR(40),
    explain_html        TEXT,
    code_snippet        TEXT,
    mermaid_code        TEXT,
    is_db               BOOLEAN NOT NULL DEFAULT FALSE,
    is_default_for_zone BOOLEAN NOT NULL DEFAULT FALSE,
    UNIQUE (zone_id, slug)
);

-- ----------------------------------------------------------------------------
-- 5. QUESTIONS & OPTIONS (3NF Options + JSONB Eval Config for Cloze/Typing)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS questions (
    question_id     SERIAL PRIMARY KEY,
    zone_id         INT NOT NULL REFERENCES zones(zone_id) ON DELETE CASCADE,
    question_key    VARCHAR(64) NOT NULL,
    source_type     VARCHAR(16) NOT NULL CHECK (source_type IN ('WILD', 'BOSS')),
    q_type          VARCHAR(16) NOT NULL CHECK (q_type IN ('quiz', 'cloze', 'typing')),
    order_no        INT NOT NULL DEFAULT 1,
    prompt          TEXT NOT NULL,
    code_template   TEXT,
    lang            VARCHAR(24),
    explanation     TEXT NOT NULL,
    coach_feedback  TEXT,
    eval_config     JSONB NOT NULL DEFAULT '{}'::jsonb, -- blanks, mustHave, hint, minRatio
    difficulty      SMALLINT NOT NULL DEFAULT 2 CHECK (difficulty BETWEEN 1 AND 3),
    tags            TEXT[] NOT NULL DEFAULT '{}',
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    UNIQUE (zone_id, question_key)
);

CREATE TABLE IF NOT EXISTS question_options (
    option_id       SERIAL PRIMARY KEY,
    question_id     INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    option_text     TEXT NOT NULL,
    is_correct      BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS question_doc_links (
    question_id     INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    doc_id          INT NOT NULL REFERENCES knowledge_docs(doc_id) ON DELETE CASCADE,
    PRIMARY KEY (question_id, doc_id)
);

-- ----------------------------------------------------------------------------
-- 6. ENROLLMENTS, PER-COURSE PROGRESS & ATTEMPTS (Spaced Repetition + Cloud Save)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS enrollments (
    enrollment_id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player_id           UUID NOT NULL REFERENCES players(player_id) ON DELETE CASCADE,
    course_id           INT NOT NULL REFERENCES courses(course_id) ON DELETE CASCADE,
    unlocked_zone_order INT NOT NULL DEFAULT 1,
    current_zone_order  INT NOT NULL DEFAULT 0,
    course_xp           INT NOT NULL DEFAULT 0,
    badges_count        INT NOT NULL DEFAULT 0,
    correct_count       INT NOT NULL DEFAULT 0,
    wrong_count         INT NOT NULL DEFAULT 0,
    state_json          JSONB NOT NULL DEFAULT '{}'::jsonb, -- Full RPG save snapshot
    last_played_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (player_id, course_id)
);

CREATE TABLE IF NOT EXISTS enrollment_zone_progress (
    enrollment_id       UUID NOT NULL REFERENCES enrollments(enrollment_id) ON DELETE CASCADE,
    zone_id             INT NOT NULL REFERENCES zones(zone_id) ON DELETE CASCADE,
    wild_wins           INT NOT NULL DEFAULT 0,
    boss_defeated       BOOLEAN NOT NULL DEFAULT FALSE,
    seen_story          BOOLEAN NOT NULL DEFAULT FALSE,
    talked_npc_keys     JSONB NOT NULL DEFAULT '[]'::jsonb,
    seen_species_keys   JSONB NOT NULL DEFAULT '[]'::jsonb,
    PRIMARY KEY (enrollment_id, zone_id)
);

CREATE TABLE IF NOT EXISTS player_attempts (
    attempt_id          BIGSERIAL PRIMARY KEY,
    enrollment_id       UUID NOT NULL REFERENCES enrollments(enrollment_id) ON DELETE CASCADE,
    question_id         INT NOT NULL REFERENCES questions(question_id) ON DELETE CASCADE,
    is_correct          BOOLEAN NOT NULL,
    submitted_answer    TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7. MULTIPLAYER ROOMS (Optional Persistent Room Registry)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS multiplayer_rooms (
    room_id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_code       VARCHAR(32) NOT NULL UNIQUE,
    course_id       INT REFERENCES courses(course_id) ON DELETE SET NULL,
    host_player_id  UUID REFERENCES players(player_id) ON DELETE SET NULL,
    mode            VARCHAR(20) NOT NULL DEFAULT 'FREE_ROAM'
                    CHECK (mode IN ('FREE_ROAM', 'COOP', 'PVP_QUIZ')),
    is_active       BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Useful Indexes
CREATE INDEX IF NOT EXISTS idx_zones_course ON zones(course_id, zone_order);
CREATE INDEX IF NOT EXISTS idx_questions_zone_source ON questions(zone_id, source_type);
CREATE INDEX IF NOT EXISTS idx_enrollments_course_rank ON enrollments(course_id, badges_count DESC, course_xp DESC);
CREATE INDEX IF NOT EXISTS idx_attempts_enrollment ON player_attempts(enrollment_id, question_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 8. ANTI-CHEAT PUBLIC VIEWS & SERVER-SIDE RPC FUNCTIONS (0 VND!)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE VIEW v_question_options_public AS
SELECT option_id, question_id, option_text
FROM question_options;

-- Upsert player + enrollment cloud save from the game client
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
    p_state_json        JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_player_id UUID;
    v_course_id INT;
    v_enroll_id UUID;
BEGIN
    INSERT INTO players (handle, display_name, member_preset, avatar_cfg, global_xp, updated_at)
    VALUES (p_handle, p_display_name, COALESCE(p_member_preset, 'custom'), COALESCE(p_avatar_cfg, '{}'::jsonb), GREATEST(p_course_xp, 0), NOW())
    ON CONFLICT (handle) DO UPDATE SET
        display_name = EXCLUDED.display_name,
        member_preset = EXCLUDED.member_preset,
        avatar_cfg = EXCLUDED.avatar_cfg,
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
        'player_id', v_player_id,
        'enrollment_id', v_enroll_id,
        'synced_at', NOW()
    );
END;
$$;

-- Server-side Quiz Checker (Anti-cheat: hides is_correct from client!)
CREATE OR REPLACE FUNCTION fn_submit_quiz_answer(
    p_enrollment_id UUID,
    p_question_id   INT,
    p_option_id     INT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_is_correct    BOOLEAN;
    v_correct_text  TEXT;
    v_exp           TEXT;
    v_coach         TEXT;
BEGIN
    SELECT is_correct INTO v_is_correct
    FROM question_options
    WHERE option_id = p_option_id AND question_id = p_question_id;

    SELECT option_text INTO v_correct_text
    FROM question_options
    WHERE question_id = p_question_id AND is_correct = TRUE
    LIMIT 1;

    SELECT explanation, coach_feedback INTO v_exp, v_coach
    FROM questions WHERE question_id = p_question_id;

    IF p_enrollment_id IS NOT NULL THEN
        INSERT INTO player_attempts (enrollment_id, question_id, is_correct, submitted_answer)
        VALUES (p_enrollment_id, p_question_id, COALESCE(v_is_correct, FALSE), p_option_id::text);
    END IF;

    RETURN jsonb_build_object(
        'is_correct', COALESCE(v_is_correct, FALSE),
        'correct_text', v_correct_text,
        'explanation', v_exp,
        'coach_feedback', v_coach
    );
END;
$$;

-- Live Leaderboard per Course (or Global across all courses if p_course_slug IS NULL)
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
AS $$
    SELECT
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
    ORDER BY e.badges_count DESC, e.course_xp DESC, accuracy_pct DESC
    LIMIT 30;
$$;

-- ----------------------------------------------------------------------------
-- 9. ROW LEVEL SECURITY (RLS) FOR FREE PUBLIC DEPLOYMENT
-- ----------------------------------------------------------------------------
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE zones ENABLE ROW LEVEL SECURITY;
ALTER TABLE npcs ENABLE ROW LEVEL SECURITY;
ALTER TABLE wild_species ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_docs ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_attempts ENABLE ROW LEVEL SECURITY;

-- Public read for courses, zones, npcs, wild_species, knowledge_docs, questions
DROP POLICY IF EXISTS "public_read_courses" ON courses;
CREATE POLICY "public_read_courses" ON courses FOR SELECT USING (visibility IN ('PUBLIC', 'UNLISTED'));
DROP POLICY IF EXISTS "public_read_zones" ON zones;
CREATE POLICY "public_read_zones" ON zones FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "public_read_npcs" ON npcs;
CREATE POLICY "public_read_npcs" ON npcs FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "public_read_wild" ON wild_species;
CREATE POLICY "public_read_wild" ON wild_species FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "public_read_docs" ON knowledge_docs;
CREATE POLICY "public_read_docs" ON knowledge_docs FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "public_read_questions" ON questions;
CREATE POLICY "public_read_questions" ON questions FOR SELECT USING (is_active = TRUE);

-- Note: question_options intentionally has NO direct anon SELECT policy!
-- Clients read options via v_question_options_public (without is_correct) and verify via fn_submit_quiz_answer().
GRANT SELECT ON v_question_options_public TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_sync_cloud_save TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_submit_quiz_answer TO anon, authenticated;
GRANT EXECUTE ON FUNCTION fn_get_leaderboard TO anon, authenticated;
