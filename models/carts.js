import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  product_name: String,
  product_price: Number,
  quantity: { type: Number, default: 1 }
}, { timestamps: true }); // Adds createdAt and updatedAt

const Cart = mongoose.model('Cart', cartSchema);

export default Cart;
