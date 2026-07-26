import { Router } from 'express';
import MenuItem from '../models/MenuItem.js';

const router = Router();

router.get('/', async (_request, response, next) => {
  try {
    const menuItems = await MenuItem.find().sort({ sortOrder: 1 }).lean();
    response.json(
      menuItems.map((item) => ({ id: item.id, name: item.name, price: item.price })),
    );
  } catch (error) {
    next(error);
  }
});

export default router;
