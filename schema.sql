CREATE TABLE IF NOT EXISTS organization (
    id UUID PRIMARY KEY,
    organization_name TEXT NOT NULL,
    hq_location TEXT NOT NULL,
    hq_lat DOUBLE PRECISION NULL,
    hq_long DOUBLE PRECISION NULL,
    focus TEXT NOT NULL,
    locations_serves_in TEXT[] NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
