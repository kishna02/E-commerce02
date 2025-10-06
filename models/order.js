import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  product_name: String,
  product_price: Number,
  product_image: String,
  name: { type: String, required: false }, 
  email: { type: String, required: false },
  phone: { type: String, required: false },
  comments: { type: String, required: false },
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
export default Order;
