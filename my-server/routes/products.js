import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getProducts,
  getProduct
} from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProduct);

export default router;