import { Router } from 'express';
import Cart from '../models/Cart.js';
import MenuItem from '../models/MenuItem.js';
import { formatCart, getPositiveQuantity, isValidCartId } from '../utils/cart.js';

const router = Router();

async function findCartOrRespond(cartId, response) {
  if (!isValidCartId(cartId)) {
    response.status(400).json({ message: 'A valid cart ID is required.' });
    return null;
  }

  const cart = await Cart.findOne({ cartId });
  if (!cart) {
    response.status(404).json({ message: 'Cart not found.' });
    return null;
  }

  return cart;
}

router.post('/', async (request, response, next) => {
  try {
    const { cartId } = request.body;
    if (!isValidCartId(cartId)) {
      return response.status(400).json({ message: 'A valid cart ID is required.' });
    }

    const cart = await Cart.findOneAndUpdate(
      { cartId },
      { $setOnInsert: { cartId } },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );

    return response.status(200).json(formatCart(cart));
  } catch (error) {
    return next(error);
  }
});

router.get('/:cartId', async (request, response, next) => {
  try {
    const cart = await findCartOrRespond(request.params.cartId, response);
    if (!cart) return undefined;

    return response.json(formatCart(cart));
  } catch (error) {
    return next(error);
  }
});

router.post('/:cartId/items', async (request, response, next) => {
  try {
    const cart = await findCartOrRespond(request.params.cartId, response);
    if (!cart) return undefined;

    const quantity = getPositiveQuantity(request.body.quantity ?? 1);
    if (!quantity || typeof request.body.menuItemId !== 'string') {
      return response.status(400).json({ message: 'A menu item and positive quantity are required.' });
    }

    const menuItem = await MenuItem.findOne({ id: request.body.menuItemId }).lean();
    if (!menuItem) {
      return response.status(404).json({ message: 'Menu item not found.' });
    }

    const existingItem = cart.items.find((item) => item.menuItemId === menuItem.id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        menuItemId: menuItem.id,
        name: menuItem.name,
        price: menuItem.price,
        quantity,
      });
    }

    await cart.save();
    return response.json(formatCart(cart));
  } catch (error) {
    return next(error);
  }
});

router.patch('/:cartId/items/:menuItemId', async (request, response, next) => {
  try {
    const cart = await findCartOrRespond(request.params.cartId, response);
    if (!cart) return undefined;

    const quantity = getPositiveQuantity(request.body.quantity);
    if (!quantity) {
      return response.status(400).json({ message: 'Quantity must be at least 1.' });
    }

    const item = cart.items.find((cartItem) => cartItem.menuItemId === request.params.menuItemId);
    if (!item) {
      return response.status(404).json({ message: 'Cart item not found.' });
    }

    item.quantity = quantity;
    await cart.save();
    return response.json(formatCart(cart));
  } catch (error) {
    return next(error);
  }
});

router.delete('/:cartId/items/:menuItemId', async (request, response, next) => {
  try {
    const cart = await findCartOrRespond(request.params.cartId, response);
    if (!cart) return undefined;

    const originalLength = cart.items.length;
    cart.items = cart.items.filter((item) => item.menuItemId !== request.params.menuItemId);
    if (cart.items.length === originalLength) {
      return response.status(404).json({ message: 'Cart item not found.' });
    }

    await cart.save();
    return response.json(formatCart(cart));
  } catch (error) {
    return next(error);
  }
});

router.delete('/:cartId/items', async (request, response, next) => {
  try {
    const cart = await findCartOrRespond(request.params.cartId, response);
    if (!cart) return undefined;

    cart.items = [];
    await cart.save();
    return response.json(formatCart(cart));
  } catch (error) {
    return next(error);
  }
});

export default router;
