-- CRA Customer and Market Intelligence Platform
-- Initial PostgreSQL database schema

BEGIN;

-- =============================================
-- 1. Market Segment Profiles
-- =============================================

CREATE TABLE IF NOT EXISTS public.market_segment_profiles (
    cluster INTEGER PRIMARY KEY,
    segment_name TEXT NOT NULL UNIQUE,
    segment_description TEXT NOT NULL,

    number_of_industries INTEGER NOT NULL
        CHECK (number_of_industries > 0),

    total_business_count BIGINT NOT NULL
        CHECK (total_business_count >= 0),

    industry_share_percentage DOUBLE PRECISION NOT NULL
        CHECK (industry_share_percentage BETWEEN 0 AND 100),

    business_share_percentage DOUBLE PRECISION NOT NULL
        CHECK (business_share_percentage BETWEEN 0 AND 100),

    mean_business_count DOUBLE PRECISION NOT NULL,
    median_business_count DOUBLE PRECISION NOT NULL,

    mean_cagr DOUBLE PRECISION NOT NULL,
    median_cagr DOUBLE PRECISION NOT NULL,

    mean_business_churn_rate DOUBLE PRECISION NOT NULL,
    median_business_churn_rate DOUBLE PRECISION NOT NULL,

    mean_growth_volatility DOUBLE PRECISION NOT NULL,
    median_growth_volatility DOUBLE PRECISION NOT NULL,

    market_characteristics TEXT NOT NULL,
    strategic_interpretation TEXT NOT NULL,
    cra_recommendation TEXT NOT NULL,
    suggested_service_focus TEXT NOT NULL
);


-- =============================================
-- 2. Industry Market Segmentation
-- =============================================

CREATE TABLE IF NOT EXISTS public.industry_market_segmentation (
    industry TEXT PRIMARY KEY,

    cluster INTEGER NOT NULL,

    segment_name TEXT NOT NULL,
    segment_description TEXT NOT NULL,

    latest_business_count BIGINT NOT NULL
        CHECK (latest_business_count >= 0),

    cagr DOUBLE PRECISION NOT NULL,
    business_churn_rate DOUBLE PRECISION NOT NULL,
    growth_volatility DOUBLE PRECISION NOT NULL,

    business_share_percentage DOUBLE PRECISION NOT NULL
        CHECK (business_share_percentage BETWEEN 0 AND 100),

    CONSTRAINT fk_industry_cluster
        FOREIGN KEY (cluster)
        REFERENCES public.market_segment_profiles(cluster)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);


-- =============================================
-- 3. Clustering Model Evaluation
-- =============================================

CREATE TABLE IF NOT EXISTS public.clustering_model_evaluation (
    model TEXT PRIMARY KEY,
    algorithm TEXT NOT NULL,
    configuration TEXT NOT NULL,

    k INTEGER NOT NULL CHECK (k >= 2),

    silhouette_score DOUBLE PRECISION NOT NULL,
    calinski_harabasz DOUBLE PRECISION NOT NULL,
    davies_bouldin DOUBLE PRECISION NOT NULL,

    cluster_sizes TEXT NOT NULL,
    minimum_cluster_size INTEGER NOT NULL,
    maximum_cluster_size INTEGER NOT NULL,

    cluster_balance_entropy DOUBLE PRECISION NOT NULL,
    imbalance_ratio DOUBLE PRECISION NOT NULL,
    largest_cluster_percentage DOUBLE PRECISION NOT NULL,

    cross_model_mean_ari DOUBLE PRECISION NOT NULL,
    cross_model_mean_nmi DOUBLE PRECISION NOT NULL,

    seed_mean_ari DOUBLE PRECISION,
    seed_std_ari DOUBLE PRECISION,
    seed_minimum_ari DOUBLE PRECISION,
    seed_perfect_agreement_rate DOUBLE PRECISION,
    seed_runs_with_singletons DOUBLE PRECISION,

    subsample_mean_ari DOUBLE PRECISION NOT NULL,
    subsample_median_ari DOUBLE PRECISION NOT NULL,
    subsample_std_ari DOUBLE PRECISION NOT NULL,
    subsample_minimum_ari DOUBLE PRECISION NOT NULL,
    subsample_perfect_agreement_rate DOUBLE PRECISION NOT NULL,
    subsample_singleton_run_rate DOUBLE PRECISION NOT NULL,
    subsample_baseline_representation_rate DOUBLE PRECISION NOT NULL,

    seed_stability_applicable BOOLEAN NOT NULL,

    internal_cluster_quality DOUBLE PRECISION NOT NULL,
    cluster_distribution_balance DOUBLE PRECISION NOT NULL,
    cross_model_agreement DOUBLE PRECISION NOT NULL,
    subsampling_robustness DOUBLE PRECISION NOT NULL,

    equal_weight_composite_score DOUBLE PRECISION NOT NULL,
    equal_weight_rank INTEGER NOT NULL UNIQUE,

    sensitivity_mean_composite_score DOUBLE PRECISION NOT NULL,
    sensitivity_mean_rank DOUBLE PRECISION NOT NULL,
    sensitivity_first_place_rate DOUBLE PRECISION NOT NULL,
    sensitivity_top_three_rate DOUBLE PRECISION NOT NULL,

    selected_model BOOLEAN NOT NULL
);


-- =============================================
-- 4. Retail Turnover Predictions
-- =============================================

CREATE TABLE IF NOT EXISTS public.retail_turnover_predictions (
    date DATE PRIMARY KEY,

    actual_retail_turnover NUMERIC(15, 2) NOT NULL,
    predicted_retail_turnover NUMERIC(15, 2) NOT NULL,

    residual NUMERIC(15, 2) NOT NULL,

    absolute_error NUMERIC(15, 2) NOT NULL
        CHECK (absolute_error >= 0),

    prediction_error_percent NUMERIC(10, 2) NOT NULL
        CHECK (prediction_error_percent >= 0)
);


-- =============================================
-- 5. Database Indexes
-- =============================================

CREATE INDEX IF NOT EXISTS idx_industry_cluster
    ON public.industry_market_segmentation(cluster);

CREATE INDEX IF NOT EXISTS idx_model_algorithm
    ON public.clustering_model_evaluation(algorithm);

CREATE UNIQUE INDEX IF NOT EXISTS idx_single_selected_model
    ON public.clustering_model_evaluation(selected_model)
    WHERE selected_model = TRUE;


-- =============================================
-- 6. Table Documentation
-- =============================================

COMMENT ON TABLE public.market_segment_profiles IS
    'Market segment profiles generated from the selected clustering model.';

COMMENT ON TABLE public.industry_market_segmentation IS
    'Industry-level market segmentation and business characteristics.';

COMMENT ON TABLE public.clustering_model_evaluation IS
    'Comparative evaluation of candidate clustering models.';

COMMENT ON TABLE public.retail_turnover_predictions IS
    'Actual and predicted Australian retail turnover with error metrics.';

COMMIT;