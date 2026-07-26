import { Router } from 'express';
import Cart from '../models/Cart.js';
import Order from '../models/Order.js';
import { isValidCartId } from '../utils/cart.js';

const router = Router();

router.post('/', async (request, response, next) => {
  try {
    const { cartId } = request.body;
    if (!isValidCartId(cartId)) {
      return response.status(400).json({ message: 'A valid cart ID is required.' });
    }

    const cart = await Cart.findOne({ cartId });
    if (!cart) {
      return response.status(404).json({ message: 'Cart not found.' });
    }
    if (cart.items.length === 0) {
      return response.status(400).json({ message: 'Your cart is empty.' });
    }

    const items = cart.items.map((item) => ({
      menuItemId: item.menuItemId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));
    const totalCost = Number(
      items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2),
    );

    const order = await Order.create({ cartId, items, totalCost });
    cart.items = [];
    await cart.save();

    return response.status(201).json({
      id: order.id,
      items: order.items,
      totalCost: order.totalCost,
      orderedAt: order.createdAt,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
