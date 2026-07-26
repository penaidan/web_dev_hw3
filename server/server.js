import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
import { seedMenu } from './seedMenu.js';

const port = Number(process.env.PORT) || 5000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/restaurant-homework';

async function startServer() {
  await mongoose.connect(mongoUri);
  await seedMenu();

  app.listen(port, () => {
    console.log(`Restaurant API is running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Could not connect to MongoDB:', error.message);
  process.exit(1);
});
