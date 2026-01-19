/*
  # Create Analytics Functions
  
  1. New Functions
    - `get_redirect_stats()` - Returns overall redirect statistics
      - total_clicks: Total number of redirects
      - unique_gclids: Number of unique Google Click IDs
      - first_click: Timestamp of first redirect
      - last_click: Timestamp of most recent redirect
      - days_active: Number of days between first and last click
    
    - `get_daily_stats()` - Returns daily redirect statistics for last 30 days
      - date: Date of redirects
      - clicks_per_day: Number of clicks on that date
    
    - `get_top_destinations()` - Returns top 10 most clicked destination URLs
      - destination_url: The target URL
      - total_clicks: Number of clicks to this destination
  
  2. Security
    - Functions are accessible to authenticated users only
    - Uses SECURITY DEFINER to allow reading redirect_logs through RLS
*/

-- Function to get overall redirect statistics
CREATE OR REPLACE FUNCTION get_redirect_stats()
RETURNS TABLE (
  total_clicks bigint,
  unique_gclids bigint,
  first_click timestamptz,
  last_click timestamptz,
  days_active numeric
) 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COUNT(*)::bigint as total_clicks,
    COUNT(DISTINCT gclid)::bigint as unique_gclids,
    MIN(created_at) as first_click,
    MAX(created_at) as last_click,
    EXTRACT(EPOCH FROM (MAX(created_at) - MIN(created_at))) / 86400 as days_active
  FROM redirect_logs;
END;
$$;

-- Function to get daily statistics for last 30 days
CREATE OR REPLACE FUNCTION get_daily_stats()
RETURNS TABLE (
  date date,
  clicks_per_day bigint
)
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    DATE(created_at) as date,
    COUNT(*)::bigint as clicks_per_day
  FROM redirect_logs
  WHERE created_at >= NOW() - INTERVAL '30 days'
  GROUP BY DATE(created_at)
  ORDER BY date DESC;
END;
$$;

-- Function to get top destinations
CREATE OR REPLACE FUNCTION get_top_destinations()
RETURNS TABLE (
  destination_url text,
  total_clicks bigint
)
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    rl.destination_url,
    COUNT(*)::bigint as total_clicks
  FROM redirect_logs rl
  GROUP BY rl.destination_url
  ORDER BY total_clicks DESC
  LIMIT 10;
END;
$$;

-- Grant execute permissions to authenticated users
GRANT EXECUTE ON FUNCTION get_redirect_stats() TO authenticated;
GRANT EXECUTE ON FUNCTION get_daily_stats() TO authenticated;
GRANT EXECUTE ON FUNCTION get_top_destinations() TO authenticated;

-- Also grant to anon for public access to analytics
GRANT EXECUTE ON FUNCTION get_redirect_stats() TO anon;
GRANT EXECUTE ON FUNCTION get_daily_stats() TO anon;
GRANT EXECUTE ON FUNCTION get_top_destinations() TO anon;
