-- CRA Customer and Market Intelligence Platform
-- Database validation and integrity checks


-- =============================================
-- 1. Validate record counts
-- =============================================

SELECT
    'market_segment_profiles' AS table_name,
    COUNT(*) AS actual_rows,
    4 AS expected_rows,
    CASE WHEN COUNT(*) = 4
        THEN 'PASS' ELSE 'FAIL'
    END AS status
FROM public.market_segment_profiles

UNION ALL

SELECT
    'industry_market_segmentation',
    COUNT(*),
    19,
    CASE WHEN COUNT(*) = 19
        THEN 'PASS' ELSE 'FAIL'
    END
FROM public.industry_market_segmentation

UNION ALL

SELECT
    'clustering_model_evaluation',
    COUNT(*),
    9,
    CASE WHEN COUNT(*) = 9
        THEN 'PASS' ELSE 'FAIL'
    END
FROM public.clustering_model_evaluation

UNION ALL

SELECT
    'retail_turnover_predictions',
    COUNT(*),
    32,
    CASE WHEN COUNT(*) = 32
        THEN 'PASS' ELSE 'FAIL'
    END
FROM public.retail_turnover_predictions;


-- =============================================
-- 2. Validate total business population
-- =============================================

SELECT
    SUM(latest_business_count) AS total_businesses,
    COUNT(*) AS total_industries,
    COUNT(DISTINCT cluster) AS total_segments,
    CASE
        WHEN SUM(latest_business_count) = 2727918
         AND COUNT(*) = 19
         AND COUNT(DISTINCT cluster) = 4
        THEN 'PASS'
        ELSE 'FAIL'
    END AS status
FROM public.industry_market_segmentation;


-- =============================================
-- 3. Validate market segment distribution
-- =============================================

SELECT
    cluster,
    segment_name,
    number_of_industries,
    total_business_count,
    ROUND(business_share_percentage::NUMERIC, 2)
        AS business_share_percent
FROM public.market_segment_profiles
ORDER BY cluster;


-- =============================================
-- 4. Validate consistency between related tables
-- =============================================

SELECT
    p.cluster,
    p.segment_name,
    p.number_of_industries AS expected_industries,
    COUNT(i.industry) AS actual_industries,
    p.total_business_count AS expected_businesses,
    SUM(i.latest_business_count) AS actual_businesses,

    CASE
        WHEN p.number_of_industries = COUNT(i.industry)
         AND p.total_business_count =
             SUM(i.latest_business_count)
         AND BOOL_AND(i.segment_name = p.segment_name)
         AND BOOL_AND(
             i.segment_description = p.segment_description
         )
        THEN 'PASS'
        ELSE 'FAIL'
    END AS status

FROM public.market_segment_profiles p

LEFT JOIN public.industry_market_segmentation i
    ON p.cluster = i.cluster

GROUP BY
    p.cluster,
    p.segment_name,
    p.number_of_industries,
    p.total_business_count

ORDER BY p.cluster;


-- =============================================
-- 5. Validate business share percentages
-- =============================================

SELECT
    ROUND(
        SUM(business_share_percentage)::NUMERIC, 4
    ) AS total_business_share,

    CASE
        WHEN ABS(
            SUM(business_share_percentage) - 100
        ) < 0.001
        THEN 'PASS'
        ELSE 'FAIL'
    END AS status

FROM public.market_segment_profiles;


-- =============================================
-- 6. Validate selected clustering model
-- =============================================

SELECT
    model,
    algorithm,
    k AS number_of_clusters,

    ROUND(silhouette_score::NUMERIC, 4)
        AS silhouette_score,

    ROUND(equal_weight_composite_score::NUMERIC, 4)
        AS composite_score,

    ROUND(subsample_mean_ari::NUMERIC, 4)
        AS subsample_mean_ari,

    equal_weight_rank,
    selected_model

FROM public.clustering_model_evaluation
WHERE selected_model = TRUE;


-- =============================================
-- 7. Validate seed stability missing values
-- =============================================

SELECT
    COUNT(*) FILTER (
        WHERE seed_mean_ari IS NULL
    ) AS missing_seed_mean_ari,

    COUNT(*) FILTER (
        WHERE seed_std_ari IS NULL
    ) AS missing_seed_std_ari,

    COUNT(*) FILTER (
        WHERE seed_minimum_ari IS NULL
    ) AS missing_seed_minimum_ari,

    COUNT(*) FILTER (
        WHERE seed_perfect_agreement_rate IS NULL
    ) AS missing_seed_agreement,

    COUNT(*) FILTER (
        WHERE seed_runs_with_singletons IS NULL
    ) AS missing_seed_singletons

FROM public.clustering_model_evaluation;


-- =============================================
-- 8. Validate retail prediction metrics
-- =============================================

SELECT
    COUNT(*) AS total_observations,
    MIN(date) AS first_observation,
    MAX(date) AS last_observation,

    ROUND(
        AVG(ABS(actual_retail_turnover -
                predicted_retail_turnover)), 2
    ) AS mae,

    ROUND(
        SQRT(AVG(POWER(
            actual_retail_turnover -
            predicted_retail_turnover, 2
        ))), 2
    ) AS rmse,

    ROUND(
        AVG(
            ABS(actual_retail_turnover -
                predicted_retail_turnover)
            / NULLIF(ABS(actual_retail_turnover), 0)
            * 100
        ), 2
    ) AS mape,

    ROUND(
        (
            1 - SUM(POWER(
                actual_retail_turnover -
                predicted_retail_turnover, 2
            )) / NULLIF(
                COUNT(*) * VAR_POP(actual_retail_turnover),
                0
            )
        )::NUMERIC, 4
    ) AS r_squared

FROM public.retail_turnover_predictions;


-- =============================================
-- 9. Validate latest retail turnover prediction
-- =============================================

SELECT
    date,
    actual_retail_turnover,
    predicted_retail_turnover,
    residual,
    absolute_error,
    prediction_error_percent
FROM public.retail_turnover_predictions
ORDER BY date DESC
LIMIT 1;