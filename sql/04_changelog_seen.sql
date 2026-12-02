-- ============================================================================
-- OPTIONAL DEDICATED COLUMN FOR CHANGELOG SEEN VERSION ON PLAYERS TABLE
-- Note: The game ALREADY stores seen version in players.avatar_cfg._seenVer
-- & enrollments.state_json.lastSeenVersion immediately with zero migration!
-- Run this SQL if you ALSO want a dedicated players.last_seen_version column.
-- ============================================================================
ALTER TABLE public.players
  ADD COLUMN IF NOT EXISTS last_seen_version VARCHAR(24);

CREATE OR REPLACE FUNCTION public.fn_mark_changelog_seen(
  p_handle TEXT,
  p_version TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.players
  SET last_seen_version = p_version,
      updated_at = NOW()
  WHERE LOWER(handle) = LOWER(TRIM(p_handle));

  RETURN jsonb_build_object('ok', true, 'version', p_version);
END;
$$;

GRANT EXECUTE ON FUNCTION public.fn_mark_changelog_seen(TEXT, TEXT) TO anon, authenticated;
