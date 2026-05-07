-- Add departure/arrival times to reservations
ALTER TABLE reservations ADD COLUMN IF NOT EXISTS departure_time TIME DEFAULT '09:00';
ALTER TABLE reservations ADD COLUMN IF NOT EXISTS return_time TIME DEFAULT '18:00';
