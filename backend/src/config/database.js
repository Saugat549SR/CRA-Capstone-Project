import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// PostgreSQL connection pool configuration
const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,

    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

// Handle unexpected database connection errors
pool.on('error', (error) => {
    console.error(
        'Unexpected PostgreSQL pool error:',
        error.message
    );
});

// Verify database connectivity
export const testDatabaseConnection = async () => {
    const client = await pool.connect();

    try {
        const result = await client.query(`
            SELECT
                current_database() AS database,
                current_user AS username,
                NOW() AS connected_at;
        `);

        console.log('PostgreSQL connection successful.');
        console.log('Database:', result.rows[0].database);
        console.log('Connected user:', result.rows[0].username);

        return result.rows[0];

    } finally {
        client.release();
    }
};

export default pool;