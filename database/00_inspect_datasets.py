from pathlib import Path
import pandas as pd

# Project directory
BASE_DIR = Path(__file__).resolve().parent.parent

SEGMENTATION_DIR = (
    BASE_DIR / "data" / "processed" / "customer_segmentation"
)

# Machine learning output datasets
datasets = {
    "market_segment_profiles":
        SEGMENTATION_DIR / "market_segment_profiles.csv",

    "industry_market_segmentation":
        SEGMENTATION_DIR / "industry_market_segmentation.csv",

    "clustering_model_evaluation":
        SEGMENTATION_DIR / "clustering_model_evaluation.csv",

    "retail_turnover_predictions":
        BASE_DIR / "outputs" / "retail_turnover_ml_predictions.csv"
}

# Inspect each dataset
for name, path in datasets.items():

    print("\n" + "=" * 80)
    print(f"DATASET: {name}")
    print("=" * 80)

    if not path.exists():
        print(f"File not found: {path}")
        continue

    df = pd.read_csv(path)

    print(f"\nRows: {df.shape[0]}")
    print(f"Columns: {df.shape[1]}")
    print(f"Duplicate rows: {df.duplicated().sum()}")

    # Column structure and data quality
    summary = pd.DataFrame({
        "Data Type": df.dtypes.astype(str),
        "Missing Values": df.isna().sum(),
        "Unique Values": df.nunique()
    })

    print("\nColumn Summary:")
    print(summary.to_string())

    print("\nSample Records:")
    print(df.head(2).to_string(index=False))

print("\nDataset inspection completed.")