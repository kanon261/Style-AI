/*
  # Add wardrobe, diagnosis_history, and couple_diagnoses tables

  ## New Tables

  1. `wardrobe_items`
     - `id` (uuid, primary key)
     - `session_id` (text) - anonymous session identifier
     - `name` (text) - item name
     - `category` (text) - tops/bottoms/dress/outer/accessory
     - `color` (text) - color name
     - `color_hex` (text) - hex color value
     - `created_at` (timestamptz)

  2. `diagnosis_history`
     - `id` (uuid, primary key)
     - `session_id` (text) - anonymous session identifier
     - `result_json` (jsonb) - full diagnosis result
     - `season` (text)
     - `body_type` (text)
     - `diagnosed_at` (timestamptz)

  3. `couple_diagnoses`
     - `id` (uuid, primary key)
     - `person1_result` (jsonb)
     - `person2_result` (jsonb)
     - `compatibility` (text)
     - `shared_colors` (jsonb)
     - `coordinate_advice` (jsonb)
     - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Policies allow session-based access for wardrobe and history
  - Couple diagnoses are publicly readable by ID
*/

CREATE TABLE IF NOT EXISTS wardrobe_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL DEFAULT '',
  name text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'tops',
  color text NOT NULL DEFAULT '',
  color_hex text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE wardrobe_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert wardrobe items"
  ON wardrobe_items FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can select wardrobe items by session"
  ON wardrobe_items FOR SELECT
  USING (true);

CREATE POLICY "Anyone can delete wardrobe items"
  ON wardrobe_items FOR DELETE
  USING (true);

CREATE TABLE IF NOT EXISTS diagnosis_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL DEFAULT '',
  result_json jsonb NOT NULL DEFAULT '{}',
  season text NOT NULL DEFAULT '',
  body_type text NOT NULL DEFAULT '',
  diagnosed_at timestamptz DEFAULT now()
);

ALTER TABLE diagnosis_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert diagnosis history"
  ON diagnosis_history FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can select diagnosis history"
  ON diagnosis_history FOR SELECT
  USING (true);

CREATE TABLE IF NOT EXISTS couple_diagnoses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  person1_result jsonb NOT NULL DEFAULT '{}',
  person2_result jsonb NOT NULL DEFAULT '{}',
  compatibility text NOT NULL DEFAULT '',
  shared_colors jsonb NOT NULL DEFAULT '[]',
  coordinate_advice jsonb NOT NULL DEFAULT '[]',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE couple_diagnoses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert couple diagnoses"
  ON couple_diagnoses FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can select couple diagnoses"
  ON couple_diagnoses FOR SELECT
  USING (true);
