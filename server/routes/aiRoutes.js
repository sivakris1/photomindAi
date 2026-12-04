import express from 'express';
import {
  semanticSearch,
  findSimilarPhotos
} from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(protect);

router.post('/search', semanticSearch);

router.get('/similar/:id', findSimilarPhotos);

export default router;