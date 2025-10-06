import express from 'express';
import Cart from '../models/carts.js';

const router = express.Router();

//list all cart items
router.get('/', async (req, res) => {
  try {
    const cart = await Cart.find();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//add product to cart
router.post('/', async (req, res) => {
  try {
    const { product_id, product_name, product_price } = req.body;

    // Checking if product already exists in cart
    let item = await Cart.findOne({ product_id });
    if (item) {
      item.quantity += 1;
      await item.save();
      return res.status(200).json(item);
    }

    item = new Cart({ product_id, product_name, product_price, quantity: 1 });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//remove cart item
router.delete('/:id', async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: 'Cart item removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
