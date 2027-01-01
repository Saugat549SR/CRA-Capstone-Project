import * as analyticsService from '../services/analytics.service.js';

// Executive overview metrics
export const getOverview = async (req, res, next) => {
    try {
        const data = await analyticsService.getOverviewMetrics();

        res.status(200).json({
            success: true,
            data,
        });
    } catch (error) {
        next(error);
    }
};

// Market segment profiles
export const getSegments = async (req, res, next) => {
    try {
        const data = await analyticsService.getMarketSegments();

        res.status(200).json({
            success: true,
            count: data.length,
            data,
        });
    } catch (error) {
        next(error);
    }
};

// Industry-level segmentation
export const getIndustries = async (req, res, next) => {
    try {
        const data = await analyticsService.getIndustrySegmentation();

        res.status(200).json({
            success: true,
            count: data.length,
            data,
        });
    } catch (error) {
        next(error);
    }
};

// Clustering model evaluation
export const getModels = async (req, res, next) => {
    try {
        const data = await analyticsService.getModelEvaluation();

        res.status(200).json({
            success: true,
            count: data.length,
            data,
        });
    } catch (error) {
        next(error);
    }
};

// Retail turnover predictions
export const getRetailPredictions = async (req, res, next) => {
    try {
        const data = await analyticsService.getRetailPredictions();

        res.status(200).json({
            success: true,
            count: data.length,
            data,
        });
    } catch (error) {
        next(error);
    }
};