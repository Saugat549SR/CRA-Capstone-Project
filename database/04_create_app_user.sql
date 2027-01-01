-- CRA Customer and Market Intelligence Platform
-- Restricted application database role

BEGIN;

-- Create the application role if it does not exist
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_roles
        WHERE rolname = 'cra_app'
    ) THEN
        CREATE ROLE cra_app WITH LOGIN;
    END IF;
END
$$;

-- Restrict administrative privileges
ALTER ROLE cra_app WITH
    NOSUPERUSER
    NOCREATEDB
    NOCREATEROLE
    NOREPLICATION
    NOBYPASSRLS;

-- Allow connection to the CRA database
GRANT CONNECT
ON DATABASE cra_market_intelligence
TO cra_app;

-- Allow access to the public schema
GRANT USAGE
ON SCHEMA public
TO cra_app;

-- Remove direct existing table privileges
REVOKE ALL PRIVILEGES
ON ALL TABLES IN SCHEMA public
FROM cra_app;

-- Grant read-only access to analytical tables
GRANT SELECT ON TABLE
    public.market_segment_profiles,
    public.industry_market_segmentation,
    public.clustering_model_evaluation,
    public.retail_turnover_predictions
TO cra_app;

COMMIT;