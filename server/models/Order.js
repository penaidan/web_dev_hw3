import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    menuItemId: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    cartId: { type: String, required: true, index: true },
    items: { type: [orderItemSchema], required: true },
    totalCost: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

export default mongoose.model('Order', orderSchema);
