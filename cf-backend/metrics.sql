-- 仅新增试玩统计。旧存档、招魂码、游戏会话和遗言都不参与统计。
-- 时间为 UTC 秒，bucket 为整点，展示时按北京时间切分。
CREATE TABLE IF NOT EXISTS play_visits (
    visit TEXT PRIMARY KEY,
    visitor TEXT NOT NULL,
    seq INTEGER NOT NULL,
    opened INTEGER NOT NULL,
    seen INTEGER NOT NULL,
    mode TEXT NOT NULL,
    starts INTEGER NOT NULL,
    resumes INTEGER NOT NULL,
    seconds INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS play_visits_seen ON play_visits(seen);
CREATE INDEX IF NOT EXISTS play_visits_person ON play_visits(visitor, starts);

CREATE TABLE IF NOT EXISTS play_hours (
    bucket INTEGER NOT NULL,
    visit TEXT NOT NULL,
    visitor TEXT NOT NULL,
    views INTEGER NOT NULL,
    starts INTEGER NOT NULL,
    resumes INTEGER NOT NULL,
    seconds INTEGER NOT NULL,
    played INTEGER NOT NULL,
    played_at INTEGER NOT NULL,
    chapter TEXT NOT NULL,
    PRIMARY KEY(bucket, visit)
);

-- 仅为结局和死亡单独留记录，以免重试或请求乱序造成重复。
CREATE TABLE IF NOT EXISTS play_outcomes (
    visit TEXT NOT NULL,
    seq INTEGER NOT NULL,
    visitor TEXT NOT NULL,
    happened INTEGER NOT NULL,
    kind TEXT NOT NULL,
    chapter TEXT NOT NULL,
    label TEXT NOT NULL,
    PRIMARY KEY(visit, seq)
);
CREATE INDEX IF NOT EXISTS play_outcomes_time ON play_outcomes(happened);
