import { Router } from 'express';
import * as analyticsController from '../controllers/analytics.controller.js';

const router = Router();

// Executive overview
router.get('/overview', analyticsController.getOverview);

// Market segmentation
router.get('/segments', analyticsController.getSegments);

// Industry segmentation
router.get('/industries', analyticsController.getIndustries);

// Clustering model evaluation
router.get('/models', analyticsController.getModels);

// Retail turnover predictions
router.get(
    '/retail-predictions',
    analyticsController.getRetailPredictions
);

export default router;