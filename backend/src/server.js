import dotenv from 'dotenv';
import app from './app.js';
import pool, {
    testDatabaseConnection
} from './config/database.js';

dotenv.config();

const PORT = Number(process.env.PORT || 5000);

let server;

// Start the backend server
const startServer = async () => {
    try {
        await testDatabaseConnection();

        server = app.listen(PORT, '127.0.0.1', () => {
            console.log('\n====================================');
            console.log('CRA Market Intelligence Backend');
            console.log('====================================');
            console.log(`Server: http://localhost:${PORT}`);
            console.log(`Health: http://localhost:${PORT}/api/health`);
            console.log(`Environment: ${process.env.NODE_ENV}`);
            console.log('====================================\n');
        });

        server.on('error', async (error) => {
            console.error('Server error:', error.message);
            await pool.end();
            process.exit(1);
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        await pool.end();
        process.exit(1);
    }
};

// Graceful shutdown
const shutdown = (signal) => {
    console.log(`\n${signal} received. Shutting down server...`);

    if (server) {
        server.close(async () => {
            await pool.end();
            console.log('Database connections closed.');
            process.exit(0);
        });
    } else {
        pool.end().finally(() => process.exit(0));
    }
};

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));

startServer();