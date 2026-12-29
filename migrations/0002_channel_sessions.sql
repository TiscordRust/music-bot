CREATE TABLE IF NOT EXISTS music_channel_state (
    guild_id TEXT NOT NULL,
    channel_id TEXT NOT NULL,
    repeat_mode TEXT NOT NULL DEFAULT 'off' CHECK (repeat_mode IN ('off', 'track', 'queue')),
    volume INTEGER NOT NULL DEFAULT 80 CHECK (volume BETWEEN 0 AND 200),
    current_track_id TEXT,
    is_playing INTEGER NOT NULL DEFAULT 0,
    position_ms INTEGER NOT NULL DEFAULT 0,
    started_at_ms INTEGER,
    vote_skips_json TEXT NOT NULL DEFAULT '[]',
    history_json TEXT NOT NULL DEFAULT '[]',
    updated_at INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (guild_id, channel_id)
);

ALTER TABLE music_queue ADD COLUMN channel_id TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS idx_music_queue_guild_chan_pos
    ON music_queue(guild_id, channel_id, position ASC, created_at ASC);
