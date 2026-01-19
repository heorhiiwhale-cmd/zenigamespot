/*
  # Create redirect logs table

  1. New Tables
    - `redirect_logs`
      - `id` (uuid, primary key) - Unique identifier
      - `source_url` (text) - Original URL visited
      - `destination_url` (text) - Target redirect URL
      - `gclid` (text) - Google Click ID parameter
      - `all_params` (jsonb) - All URL parameters as JSON
      - `user_agent` (text) - Browser user agent
      - `referrer` (text) - HTTP referrer
      - `created_at` (timestamptz) - Timestamp of redirect

  2. Security
    - Enable RLS on `redirect_logs` table
    - Add policy for inserting redirect logs (public access for tracking)
    - Add policy for reading logs (authenticated users only)
*/

CREATE TABLE IF NOT EXISTS redirect_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_url text NOT NULL,
  destination_url text NOT NULL,
  gclid text,
  all_params jsonb DEFAULT '{}'::jsonb,
  user_agent text,
  referrer text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE redirect_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public to insert redirect logs"
  ON redirect_logs
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read redirect logs"
  ON redirect_logs
  FOR SELECT
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_redirect_logs_gclid ON redirect_logs(gclid);
CREATE INDEX IF NOT EXISTS idx_redirect_logs_created_at ON redirect_logs(created_at DESC);