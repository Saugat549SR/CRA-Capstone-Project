
import { loadCSV } from './csvService'

import type {
  IndustrySegmentation,
  MarketSegmentProfile,
  RetailPrediction,
  OverviewMetrics,
} from '../types/analytics'


// Load industry segmentation data
export function getIndustrySegmentation() {
  return loadCSV<IndustrySegmentation>(
    'industry_market_segmentation.csv'
  )
}


// Load market segment profiles
export function getMarketSegmentProfiles() {
  return loadCSV<MarketSegmentProfile>(
    'market_segment_profiles.csv'
  )
}


// Load retail turnover predictions
export function getRetailPredictions() {
  return loadCSV<RetailPrediction>(
    'retail_turnover_ml_predictions.csv'
  )
}


// Calculate R-squared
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


// Calculate Executive Overview metrics
export async function getOverviewMetrics():
  Promise<OverviewMetrics> {

  const [industries, predictions] = await Promise.all([
    getIndustrySegmentation(),
    getRetailPredictions(),
  ])

  if (
    industries.some(
      (row) =>
        !row.Industry ||
        !Number.isInteger(row.Cluster) ||
        !Number.isFinite(row.Latest_Business_Count) ||
        row.Latest_Business_Count < 0
    )
  ) {
    throw new Error('Invalid industry segmentation data')
  }

  const totalIndustries = new Set(
    industries.map((row) => row.Industry)
  ).size

  if (totalIndustries !== industries.length) {
    throw new Error('Duplicate industry records detected')
  }

  const totalBusinesses = industries.reduce(
    (sum, row) => sum + row.Latest_Business_Count,
    0
  )

  const totalSegments = new Set(
    industries.map((row) => row.Cluster)
  ).size

  const rSquared = calculateRSquared(predictions)

  return {
    totalBusinesses,
    totalIndustries,
    totalSegments,
    rSquared,
  }
}
