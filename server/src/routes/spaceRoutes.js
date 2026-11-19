import { Router } from 'express';
import { getSpaces, getSpaceBySlug } from '../controllers/spaceController.js';

const router = Router();

// GET /api/spaces
router.get('/', getSpaces);

// GET /api/spaces/:slug
router.get('/:slug', getSpaceBySlug);

export default router;
