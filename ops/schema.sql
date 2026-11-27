CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY,
  phone TEXT NOT NULL UNIQUE,
  name TEXT,
  lang TEXT NOT NULL DEFAULT 'en',
  source TEXT NOT NULL DEFAULT 'whatsapp',
  campaign TEXT,
  intent TEXT,
  model TEXT,
  stage TEXT NOT NULL DEFAULT 'new',
  showroom TEXT NOT NULL DEFAULT 'anekal',
  bot INTEGER NOT NULL DEFAULT 1,
  attention INTEGER NOT NULL DEFAULT 0,
  opted_out INTEGER NOT NULL DEFAULT 0,
  no_answer INTEGER NOT NULL DEFAULT 0,
  consent_at TEXT,
  consent_how TEXT,
  notes TEXT,
  next_at TEXT,
  lost_reason TEXT,
  last_in_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS leads_next ON leads(next_at);
CREATE INDEX IF NOT EXISTS leads_stage ON leads(stage);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY,
  lead_id INTEGER NOT NULL REFERENCES leads(id),
  dir TEXT NOT NULL,
  author TEXT NOT NULL,
  body TEXT NOT NULL,
  wa_id TEXT UNIQUE,
  status TEXT,
  at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS messages_lead ON messages(lead_id, id);

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY,
  lead_id INTEGER NOT NULL REFERENCES leads(id),
  kind TEXT NOT NULL,
  detail TEXT,
  at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS events_kind ON events(kind, at);

CREATE TABLE IF NOT EXISTS vehicles (
  id INTEGER PRIMARY KEY,
  lead_id INTEGER NOT NULL REFERENCES leads(id),
  model TEXT,
  reg_no TEXT,
  power TEXT NOT NULL DEFAULT 'petrol',
  sold_on TEXT NOT NULL,
  services_done INTEGER NOT NULL DEFAULT 0,
  last_service_on TEXT,
  next_service_on TEXT,
  insurance_due_on TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS vehicles_service ON vehicles(next_service_on);
CREATE INDEX IF NOT EXISTS vehicles_insurance ON vehicles(insurance_due_on);

CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY,
  lead_id INTEGER NOT NULL REFERENCES leads(id),
  vehicle_id INTEGER REFERENCES vehicles(id),
  kind TEXT NOT NULL,
  due_on TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  detail TEXT,
  done_at TEXT,
  UNIQUE (lead_id, vehicle_id, kind, due_on)
);
CREATE INDEX IF NOT EXISTS jobs_due ON jobs(status, due_on);
