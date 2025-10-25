import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getOrders,
  getOrder,
  createOrder,
  updateOrderToPaid,
  getMyOrders
} from '../controllers/orderController.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.post('/', createOrder);
router.get('/myorders', getMyOrders);
router.get('/:id', getOrder);
router.put('/:id/pay', updateOrderToPaid);

export default router;