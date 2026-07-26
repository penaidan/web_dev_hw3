import MenuItem from './models/MenuItem.js';
import { menuItems } from './data/menuItems.js';

export async function seedMenu() {
  await MenuItem.bulkWrite(
    menuItems.map((item) => ({
      updateOne: {
        filter: { id: item.id },
        update: { $set: item },
        upsert: true,
      },
    })),
  );
}
