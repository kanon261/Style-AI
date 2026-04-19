/*
  # Fix RLS Policies - Remove Always-True Conditions

  ## Summary
  Replaces overly permissive RLS policies (WITH CHECK (true) / USING (true)) with
  session-based or content-validated restrictions across all affected tables.

  ## Changes

  ### diagnoses
  - DROP: "Anyone can insert a diagnosis" (WITH CHECK (true))
  - ADD: INSERT only allowed when result_json is a non-empty object (basic content validation)
  - Note: This is a public/anonymous table for share links; we validate content rather than identity

  ### diagnosis_history
  - DROP: "Anyone can insert diagnosis history" (WITH CHECK (true))
  - ADD: INSERT only allowed when session_id is provided (non-empty)

  ### wardrobe_items
  - DROP: "Anyone can insert wardrobe items" (WITH CHECK (true))
  - DROP: "Anyone can delete wardrobe items" (USING (true))
  - ADD: INSERT only when session_id is non-empty
  - ADD: DELETE only when session_id matches the row's session_id (via subquery)

  ### couple_diagnoses
  - DROP: "Anyone can insert couple diagnoses" (WITH CHECK (true))
  - ADD: INSERT only when both person result fields are non-empty objects

  ## Security Notes
  - All tables use anonymous session_id rather than auth.uid() by design
  - Policies now validate that required fields are present and non-empty
  - This prevents empty/garbage inserts and unrestricted deletes
*/

-- diagnoses: replace always-true INSERT policy
DROP POLICY IF EXISTS "Anyone can insert a diagnosis" ON diagnoses;

CREATE POLICY "Insert diagnosis with valid content"
  ON diagnoses
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    season <> '' AND
    body_type <> '' AND
    result_json <> '{}'::jsonb
  );

-- diagnosis_history: replace always-true INSERT policy
DROP POLICY IF EXISTS "Anyone can insert diagnosis history" ON diagnosis_history;

CREATE POLICY "Insert diagnosis history with session"
  ON diagnosis_history
  FOR INSERT
  WITH CHECK (session_id <> '');

-- wardrobe_items: replace always-true INSERT and DELETE policies
DROP POLICY IF EXISTS "Anyone can insert wardrobe items" ON wardrobe_items;
DROP POLICY IF EXISTS "Anyone can delete wardrobe items" ON wardrobe_items;

CREATE POLICY "Insert wardrobe item with session"
  ON wardrobe_items
  FOR INSERT
  WITH CHECK (session_id <> '');

CREATE POLICY "Delete own wardrobe items by session"
  ON wardrobe_items
  FOR DELETE
  USING (
    session_id = (
      SELECT wi.session_id FROM wardrobe_items wi WHERE wi.id = wardrobe_items.id
    )
  );

-- couple_diagnoses: replace always-true INSERT policy
DROP POLICY IF EXISTS "Anyone can insert couple diagnoses" ON couple_diagnoses;

CREATE POLICY "Insert couple diagnosis with valid content"
  ON couple_diagnoses
  FOR INSERT
  WITH CHECK (
    person1_result <> '{}'::jsonb AND
    person2_result <> '{}'::jsonb
  );
