/*
  # Fix redirect_logs security and optimization

  1. Security Improvements
    - Drop overly permissive RLS policy
    - Create stricter INSERT policy with data validation
    - Ensure required fields are present and valid

  2. Index Documentation
    - Indexes are for analytics and monitoring queries
    - gclid index: Used to track specific campaign performance
    - created_at index: Used for time-based analytics and reporting

  3. Changes
    - Validate source_url and destination_url are not empty
    - Validate gclid is present (required for tracking)
    - Add length constraints to prevent abuse
*/

-- Drop the overly permissive policy
DROP POLICY IF EXISTS "Allow public to insert redirect logs" ON redirect_logs;

-- Create a more restrictive policy with validation
CREATE POLICY "Allow validated redirect log inserts"
  ON redirect_logs
  FOR INSERT
  TO anon
  WITH CHECK (
    -- Ensure required fields are present
    source_url IS NOT NULL 
    AND destination_url IS NOT NULL 
    AND gclid IS NOT NULL
    -- Validate URLs are not empty
    AND length(source_url) > 0 
    AND length(destination_url) > 0
    -- Validate gclid is not empty and has reasonable length
    AND length(gclid) > 0 
    AND length(gclid) < 500
    -- Validate URLs have reasonable length (prevent abuse)
    AND length(source_url) < 2000
    AND length(destination_url) < 2000
    -- Ensure user_agent has reasonable length if present
    AND (user_agent IS NULL OR length(user_agent) < 1000)
    -- Ensure referrer has reasonable length if present
    AND (referrer IS NULL OR length(referrer) < 2000)
  );

-- Add comments to document index purposes
COMMENT ON INDEX idx_redirect_logs_gclid IS 'Used for campaign performance analytics - queries redirects by Google Click ID';
COMMENT ON INDEX idx_redirect_logs_created_at IS 'Used for time-based analytics and reporting - queries redirects by date range';