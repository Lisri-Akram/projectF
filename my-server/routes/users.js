import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect); // All routes below are protected

router.get('/', (req, res) => {
  res.json({ message: 'Users route - coming soon' });
});

export default router;