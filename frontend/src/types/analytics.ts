
export interface IndustrySegmentation {
  Industry: string
  Cluster: number
  Segment_Name: string
  Segment_Description: string
  Latest_Business_Count: number
  CAGR: number
  Business_Churn_Rate: number
  Growth_Volatility: number
  Business_Share_Percentage: number
}

export interface MarketSegmentProfile {
  Cluster: number
  Segment_Name: string
  Segment_Description: string
  Number_of_Industries: number
  Total_Business_Count: number
  Industry_Share_Percentage: number
  Business_Share_Percentage: number
  Mean_Business_Count: number
  Median_Business_Count: number
  Mean_CAGR: number
  Median_CAGR: number
  Mean_Business_Churn_Rate: number
  Median_Business_Churn_Rate: number
  Mean_Growth_Volatility: number
  Median_Growth_Volatility: number
  Market_Characteristics: string
  Strategic_Interpretation: string
  CRA_Recommendation: string
  Suggested_Service_Focus: string
}

export interface RetailPrediction {
  Date: string
  'Actual Retail Turnover': number
  'Predicted Retail Turnover': number
  Residual: number
  'Absolute Error': number
  'Prediction Error Percent': number
}

export interface OverviewMetrics {
  totalBusinesses: number
  totalIndustries: number
  totalSegments: number
  rSquared: number
}
