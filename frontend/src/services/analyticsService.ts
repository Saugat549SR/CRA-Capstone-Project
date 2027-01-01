import { fetchAPI } from './apiService'

import type {
  IndustrySegmentation,
  MarketSegmentProfile,
  RetailPrediction,
  OverviewMetrics,
} from '../types/analytics'


// Backend response record
type ApiRecord = Record<string, unknown>


// Validate numeric fields
function readNumber(value: unknown, field: string): number {
  let numericValue: number

  if (typeof value === 'number') {
    numericValue = value
  } else if (
    typeof value === 'string' &&
    value.trim() !== ''
  ) {
    numericValue = Number(value)
  } else {
    throw new Error(`Invalid numeric field: ${field}`)
  }

  if (!Number.isFinite(numericValue)) {
    throw new Error(`Invalid numeric field: ${field}`)
  }

  return numericValue
}

// Validate text fields
function readString(value: unknown, field: string): string {
  if (typeof value !== 'string') {
    throw new Error(`Invalid text field: ${field}`)
  }

  return value
}


// Retrieve industry segmentation from PostgreSQL
export async function getIndustrySegmentation():
  Promise<IndustrySegmentation[]> {

  const data = await fetchAPI<ApiRecord[]>(
    '/analytics/industries'
  )

  return data.map((row) => ({
    Industry: readString(row.industry, 'industry'),

    Cluster: readNumber(row.cluster, 'cluster'),

    Segment_Name: readString(
      row.segment_name, 'segment_name'
    ),

    Segment_Description: readString(
      row.segment_description, 'segment_description'
    ),

    Latest_Business_Count: readNumber(
      row.latest_business_count, 'latest_business_count'
    ),

    CAGR: readNumber(row.cagr, 'cagr'),

    Business_Churn_Rate: readNumber(
      row.business_churn_rate, 'business_churn_rate'
    ),

    Growth_Volatility: readNumber(
      row.growth_volatility, 'growth_volatility'
    ),

    Business_Share_Percentage: readNumber(
      row.business_share_percentage,
      'business_share_percentage'
    ),
  }))
}


// Retrieve market segment profiles from PostgreSQL
export async function getMarketSegmentProfiles():
  Promise<MarketSegmentProfile[]> {

  const data = await fetchAPI<ApiRecord[]>(
    '/analytics/segments'
  )

  return data.map((row) => ({
    Cluster: readNumber(row.cluster, 'cluster'),

    Segment_Name: readString(
      row.segment_name, 'segment_name'
    ),

    Segment_Description: readString(
      row.segment_description, 'segment_description'
    ),

    Number_of_Industries: readNumber(
      row.number_of_industries, 'number_of_industries'
    ),

    Total_Business_Count: readNumber(
      row.total_business_count, 'total_business_count'
    ),

    Industry_Share_Percentage: readNumber(
      row.industry_share_percentage,
      'industry_share_percentage'
    ),

    Business_Share_Percentage: readNumber(
      row.business_share_percentage,
      'business_share_percentage'
    ),

    Mean_Business_Count: readNumber(
      row.mean_business_count, 'mean_business_count'
    ),

    Median_Business_Count: readNumber(
      row.median_business_count, 'median_business_count'
    ),

    Mean_CAGR: readNumber(
      row.mean_cagr, 'mean_cagr'
    ),

    Median_CAGR: readNumber(
      row.median_cagr, 'median_cagr'
    ),

    Mean_Business_Churn_Rate: readNumber(
      row.mean_business_churn_rate,
      'mean_business_churn_rate'
    ),

    Median_Business_Churn_Rate: readNumber(
      row.median_business_churn_rate,
      'median_business_churn_rate'
    ),

    Mean_Growth_Volatility: readNumber(
      row.mean_growth_volatility,
      'mean_growth_volatility'
    ),

    Median_Growth_Volatility: readNumber(
      row.median_growth_volatility,
      'median_growth_volatility'
    ),

    Market_Characteristics: readString(
      row.market_characteristics,
      'market_characteristics'
    ),

    Strategic_Interpretation: readString(
      row.strategic_interpretation,
      'strategic_interpretation'
    ),

    CRA_Recommendation: readString(
      row.cra_recommendation, 'cra_recommendation'
    ),

    Suggested_Service_Focus: readString(
      row.suggested_service_focus,
      'suggested_service_focus'
    ),
  }))
}


// Retrieve retail turnover predictions from PostgreSQL
export async function getRetailPredictions():
  Promise<RetailPrediction[]> {

  const data = await fetchAPI<ApiRecord[]>(
    '/analytics/retail-predictions'
  )

  return data.map((row) => ({
    Date: readString(row.date, 'date'),

    'Actual Retail Turnover': readNumber(
      row.actual_retail_turnover,
      'actual_retail_turnover'
    ),

    'Predicted Retail Turnover': readNumber(
      row.predicted_retail_turnover,
      'predicted_retail_turnover'
    ),

    Residual: readNumber(row.residual, 'residual'),

    'Absolute Error': readNumber(
      row.absolute_error, 'absolute_error'
    ),

    'Prediction Error Percent': readNumber(
      row.prediction_error_percent,
      'prediction_error_percent'
    ),
  }))
}


// Calculate R-squared for analytical validation
export function calculateRSquared(
  data: RetailPrediction[]
): number {

  if (
    data.length < 2 ||
    data.some(
      (row) =>
        !Number.isFinite(row['Actual Retail Turnover']) ||
        !Number.isFinite(row['Predicted Retail Turnover'])
    )
  ) {
    throw new Error('Invalid retail prediction data')
  }

  const meanActual =
    data.reduce(
      (sum, row) => sum + row['Actual Retail Turnover'],
      0
    ) / data.length

  const ssResidual = data.reduce(
    (sum, row) =>
      sum +
      Math.pow(
        row['Actual Retail Turnover'] -
        row['Predicted Retail Turnover'],
        2
      ),
    0
  )

  const ssTotal = data.reduce(
    (sum, row) =>
      sum +
      Math.pow(
        row['Actual Retail Turnover'] - meanActual,
        2
      ),
    0
  )

  if (ssTotal === 0) {
    throw new Error('R-squared is undefined')
  }

  return 1 - ssResidual / ssTotal
}


// Retrieve Executive Overview metrics from backend
export async function getOverviewMetrics():
  Promise<OverviewMetrics> {

  const data = await fetchAPI<ApiRecord>(
    '/analytics/overview'
  )

  return {
    totalBusinesses: readNumber(
      data.totalBusinesses, 'totalBusinesses'
    ),

    totalIndustries: readNumber(
      data.totalIndustries, 'totalIndustries'
    ),

    totalSegments: readNumber(
      data.totalSegments, 'totalSegments'
    ),

    rSquared: readNumber(
      data.rSquared, 'rSquared'
    ),
  }
}