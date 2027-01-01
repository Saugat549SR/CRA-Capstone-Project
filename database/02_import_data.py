from pathlib import Path
import os
import re

import pandas as pd
import psycopg
from psycopg import sql
from dotenv import load_dotenv


# Project paths and database configuration
BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / "database" / ".env", override=True)

SEGMENTATION_DIR = (
    BASE_DIR / "data" / "processed" / "customer_segmentation"
)


# Dataset configuration in foreign key dependency order
DATASETS = {
    "market_segment_profiles": {
        "path": SEGMENTATION_DIR / "market_segment_profiles.csv",
        "expected_rows": 4
    },
    "industry_market_segmentation": {
        "path": SEGMENTATION_DIR / "industry_market_segmentation.csv",
        "expected_rows": 19
    },
    "clustering_model_evaluation": {
        "path": SEGMENTATION_DIR / "clustering_model_evaluation.csv",
        "expected_rows": 9
    },
    "retail_turnover_predictions": {
        "path": BASE_DIR / "outputs" / "retail_turnover_ml_predictions.csv",
        "expected_rows": 32
    }
}


# Standardise CSV column names
def normalise_column(name):
    return re.sub(r"\s+", "_", name.strip()).lower()


# Convert Pandas values into PostgreSQL-compatible values
def convert_value(value):

    if pd.isna(value):
        return None

    if hasattr(value, "item"):
        return value.item()

    return value


# Load and validate datasets before importing
def load_datasets():

    prepared = {}

    for table, config in DATASETS.items():

        path = config["path"]

        if not path.exists():
            raise FileNotFoundError(f"Dataset not found: {path}")

        df = pd.read_csv(path)

        df.columns = [
            normalise_column(col) for col in df.columns
        ]

        if df.columns.duplicated().any():
            raise ValueError(f"Duplicate column names in {table}")

        if len(df) != config["expected_rows"]:
            raise ValueError(f"Unexpected row count in {table}")

        if df.duplicated().any():
            raise ValueError(f"Duplicate records in {table}")

        if "date" in df.columns:
            df["date"] = pd.to_datetime(
                df["date"], errors="raise"
            ).dt.date

        prepared[table] = df

        print(f"Validated: {table} ({len(df)} rows)")

    return prepared


# Import a dataset into its PostgreSQL table
def import_dataset(cur, table, df):

    columns = df.columns.tolist()

    # Verify that CSV columns match the database schema
    cur.execute("""
        SELECT column_name
        FROM information_schema.columns
        WHERE table_schema = 'public'
        AND table_name = %s;
    """, (table,))

    database_columns = {row[0] for row in cur.fetchall()}

    if set(columns) != database_columns:
        raise ValueError(
            f"Column mismatch in {table}\n"
            f"CSV only: {set(columns) - database_columns}\n"
            f"Database only: {database_columns - set(columns)}"
        )

    query = sql.SQL("""
        INSERT INTO {}.{} ({})
        VALUES ({})
    """).format(
        sql.Identifier("public"),
        sql.Identifier(table),
        sql.SQL(", ").join(
            sql.Identifier(col) for col in columns
        ),
        sql.SQL(", ").join(
            sql.Placeholder() for _ in columns
        )
    )

    records = [
        tuple(convert_value(value) for value in row)
        for row in df.itertuples(index=False, name=None)
    ]

    cur.executemany(query, records)

    cur.execute(
        sql.SQL("SELECT COUNT(*) FROM {}.{}").format(
            sql.Identifier("public"),
            sql.Identifier(table)
        )
    )

    imported_count = cur.fetchone()[0]

    if imported_count != len(df):
        raise ValueError(f"Row count mismatch in {table}")

    print(f"Imported: {table} ({imported_count} rows)")

    return imported_count


# Main database migration
def main():

    print("=" * 65)
    print("CRA - PostgreSQL Dataset Migration")
    print("=" * 65)

    prepared = load_datasets()

    total_records = 0

    with psycopg.connect(
        host=os.getenv("DB_HOST"),
        port=os.getenv("DB_PORT"),
        dbname=os.getenv("DB_NAME"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        connect_timeout=5
    ) as conn:

        with conn.cursor() as cur:

            print("\nDatabase connection successful.")

            # Protect existing records from accidental overwrites
            for table in prepared:

                cur.execute(
                    sql.SQL(
                        "SELECT COUNT(*) FROM {}.{}"
                    ).format(
                        sql.Identifier("public"),
                        sql.Identifier(table)
                    )
                )

                if cur.fetchone()[0] != 0:
                    raise ValueError(
                        f"Table {table} is not empty. "
                        "Import stopped to protect existing data."
                    )

            print("\nStarting dataset migration...\n")

            for table, df in prepared.items():

                total_records += import_dataset(
                    cur, table, df
                )

    print("\n" + "=" * 65)
    print("DATA MIGRATION COMPLETED SUCCESSFULLY")
    print(f"Total tables imported: {len(prepared)}")
    print(f"Total records imported: {total_records}")
    print("=" * 65)


if __name__ == "__main__":

    try:
        main()

    except Exception as error:
        print(f"\nMigration failed: {error}")
        print("No partial import has been committed.")
        raise SystemExit(1)