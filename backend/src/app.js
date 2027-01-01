import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import pool from './config/database.js';
import analyticsRoutes from './routes/analytics.routes.js';

dotenv.config();

const app = express();

// Security middleware
app.use(helmet());



// Cross-origin resource sharing
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET'],
}));

// Request body parsing
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Root endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'CRA Market Intelligence API',
        version: '1.0.0',
    });
});

// API health check
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.status(200).json({
            success: true,
            status: 'healthy',
            service: 'CRA Market Intelligence API',
            database: 'connected',
            timestamp: new Date().toISOString(),
        });

    } catch (error) {
        console.error('Health check failed:', error.message);

        res.status(503).json({
            success: false,
            status: 'unhealthy',
            database: 'disconnected',
        });
    }
});
// Analytics API routes
app.use('/api/analytics', analyticsRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found',
    });
});

// Global error handling
app.use((error, req, res, next) => {
    console.error('API error:', error.message);

    if (res.headersSent) {
        return next(error);
    }

    res.status(500).json({
        success: false,
        message: 'Internal server error',
    });
});


export default app;