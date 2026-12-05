CREATE TABLE IF NOT EXISTS analytics_events (
  id uuid PRIMARY KEY,
  received_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS analytics_events_received_at ON analytics_events (received_at);

CREATE TABLE IF NOT EXISTS analytics_daily (
  day date NOT NULL,
  path text NOT NULL,
  views bigint NOT NULL CHECK (views > 0),
  PRIMARY KEY (day, path)
);

CREATE TABLE IF NOT EXISTS analytics_settings (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  started_at timestamptz NOT NULL
);

CREATE TABLE IF NOT EXISTS analytics_history (
  source text NOT NULL,
  metric text NOT NULL,
  label text NOT NULL,
  start_day date NOT NULL,
  end_day date NOT NULL CHECK (end_day >= start_day),
  value bigint NOT NULL CHECK (value >= 0),
  PRIMARY KEY (source, metric, label, start_day, end_day)
);

CREATE TABLE IF NOT EXISTS analytics_delivery (
  week_start date PRIMARY KEY,
  payload jsonb NOT NULL,
  provider_id text
);
