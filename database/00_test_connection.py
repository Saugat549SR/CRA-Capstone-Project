from pathlib import Path
import os
import psycopg
from dotenv import load_dotenv

# Load database credentials
ENV_PATH = Path(__file__).resolve().parent / ".env"
load_dotenv(ENV_PATH, override=True)

try:
    with psycopg.connect(
        host=os.getenv("DB_HOST"),
        port=os.getenv("DB_PORT"),
        dbname=os.getenv("DB_NAME"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        connect_timeout=5
    ) as conn:

        with conn.cursor() as cur:

            cur.execute("SELECT current_database(), current_user;")
            database, user = cur.fetchone()

            print("PostgreSQL connection successful!")
            print(f"Database: {database}")
            print(f"Connected user: {user}")

            cur.execute("""
                SELECT table_name
                FROM information_schema.tables
                WHERE table_schema = 'public'
                AND table_type = 'BASE TABLE'
                ORDER BY table_name;
            """)

            tables = cur.fetchall()

            print(f"\nAvailable tables: {len(tables)}")

            for table in tables:
                print(f" - {table[0]}")

except psycopg.Error as error:
    print(f"Database connection failed: {error}")
    raise SystemExit(1)