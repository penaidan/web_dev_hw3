import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    sortOrder: { type: Number, required: true, min: 1 },
  },
  { timestamps: true },
);

export default mongoose.model('MenuItem', menuItemSchema);
