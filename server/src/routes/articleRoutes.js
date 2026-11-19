import { Router } from 'express';
import {
  getArticles,
  getFeaturedArticles,
  getArticleBySlug,
} from '../controllers/articleController.js';

const router = Router();

// GET /api/articles/featured
router.get('/featured', getFeaturedArticles);

// GET /api/articles
router.get('/', getArticles);

// GET /api/articles/:slug
router.get('/:slug', getArticleBySlug);

export default router;
