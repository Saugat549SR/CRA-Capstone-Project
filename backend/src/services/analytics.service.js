import pool from '../config/database.js';

// Retrieve executive overview metrics
export const getOverviewMetrics = async () => {
    const result = await pool.query(`
        WITH market_metrics AS (
            SELECT
                SUM(latest_business_count)::BIGINT
                    AS total_businesses,
                COUNT(*)::INTEGER
                    AS total_industries,
                COUNT(DISTINCT cluster)::INTEGER
                    AS total_segments
            FROM public.industry_market_segmentation
        ),
        retail_metrics AS (
            SELECT
                1 - (
                    SUM(
                        POWER(
                            actual_retail_turnover -
                            predicted_retail_turnover, 2
                        )
                    ) /
                    NULLIF(
                        COUNT(*) *
                        VAR_POP(actual_retail_turnover),
                        0
                    )
                ) AS r_squared
            FROM public.retail_turnover_predictions
        )
        SELECT
            m.total_businesses,
            m.total_industries,
            m.total_segments,
            ROUND(r.r_squared::NUMERIC, 4) AS r_squared
        FROM market_metrics m
        CROSS JOIN retail_metrics r;
    `);

    const row = result.rows[0];

    return {
        totalBusinesses: Number(row.total_businesses),
        totalIndustries: Number(row.total_industries),
        totalSegments: Number(row.total_segments),
        rSquared: row.r_squared === null
            ? null
            : Number(row.r_squared),
    };
};

// Retrieve market segment profiles
export const getMarketSegments = async () => {
    const result = await pool.query(`
        SELECT *
        FROM public.market_segment_profiles
        ORDER BY cluster;
    `);

    return result.rows;
};

// Retrieve industry-level segmentation
export const getIndustrySegmentation = async () => {
    const result = await pool.query(`
        SELECT *
        FROM public.industry_market_segmentation
        ORDER BY latest_business_count DESC;
    `);

    return result.rows;
};

// Retrieve clustering model evaluation results
export const getModelEvaluation = async () => {
    const result = await pool.query(`
        SELECT *
        FROM public.clustering_model_evaluation
        ORDER BY equal_weight_rank;
    `);

    return result.rows;
};

// Retrieve retail turnover predictions
export const getRetailPredictions = async () => {
    const result = await pool.query(`
        SELECT
            date::TEXT AS date,
            actual_retail_turnover,
            predicted_retail_turnover,
            residual,
            absolute_error,
            prediction_error_percent
        FROM public.retail_turnover_predictions
        ORDER BY date;
    `);

    return result.rows.map((row) => ({
        date: row.date,
        actual_retail_turnover:
            Number(row.actual_retail_turnover),
        predicted_retail_turnover:
            Number(row.predicted_retail_turnover),
        residual: Number(row.residual),
        absolute_error: Number(row.absolute_error),
        prediction_error_percent:
            Number(row.prediction_error_percent),
    }));
};