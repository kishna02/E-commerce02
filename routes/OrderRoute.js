import express from 'express';
import Order from '../models/order.js';

const router = express.Router();

//List all orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ error: err.message });
  }
});

//Place a new order
router.post('/', async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    const saved = await newOrder.save();
    res.json(saved);
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({ error: err.message });
  }
});

//Update order status
router.put('/:id/status', async (req, res) => {
  const { status } = req.body;

  console.log('Received status update request:', req.params.id, req.body);
  try {
    //Find and update order
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true } 
    );

    if (!updated) {
      console.warn('Order not found:', req.params.id);
      return res.status(404).json({ error: 'Order not found' });
    }

    console.log('Order updated successfully:', updated);
    res.json(updated);
  } catch (err) {
    console.error('Error updating order:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
