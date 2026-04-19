/*
  # Create diagnoses table for share functionality

  ## New Tables
  - `diagnoses`
    - `id` (uuid, primary key) - unique ID used as share URL
    - `season` (text) - personal color season (spring/summer/autumn/winter)
    - `season_label` (text) - Japanese label for season
    - `body_type` (text) - body type (straight/wave/natural)
    - `body_type_label` (text) - Japanese label for body type
    - `type` (text) - diagnosis type name
    - `result_json` (jsonb) - full diagnosis result stored as JSON
    - `created_at` (timestamptz)

  ## Security
  - RLS enabled
  - Public can INSERT (no auth required - anonymous diagnosis)
  - Public can SELECT by id (for share links)
*/

CREATE TABLE IF NOT EXISTS diagnoses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  season text NOT NULL DEFAULT '',
  season_label text NOT NULL DEFAULT '',
  body_type text NOT NULL DEFAULT '',
  body_type_label text NOT NULL DEFAULT '',
  type text NOT NULL DEFAULT '',
  result_json jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE diagnoses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert a diagnosis"
  ON diagnoses
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can read a diagnosis by id"
  ON diagnoses
  FOR SELECT
  TO anon, authenticated
  USING (true);
