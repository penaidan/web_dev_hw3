# Restaurant Website: MongoDB Backend

This project is a React/Vite restaurant website with an Express and MongoDB API. The visual frontend remains unchanged; its menu, cart, and order data now come from the API.

## Prerequisites

- Node.js 18 or later
- A running MongoDB instance, either local or MongoDB Atlas

## Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set `MONGODB_URI`.

   For a local MongoDB instance, the included value works:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/restaurant-homework
   PORT=5000
   ```

   For MongoDB Atlas, use the connection string supplied by Atlas, for example:

   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/restaurant-homework?retryWrites=true&w=majority
   ```

## Run the application

Open two terminals in the project folder.

1. Start the API and MongoDB connection:

   ```bash
   npm run server
   ```

2. Start the React frontend:

   ```bash
   npm run dev
   ```

Open the Vite URL shown in the second terminal (normally `http://localhost:5173`). Vite forwards `/api` requests to the Express server on port 5000.

## Data behavior

On server startup, the existing six menu items are seeded into MongoDB's `menuitems` collection. Existing items are updated rather than duplicated.

Each browser receives an anonymous cart identifier. That identifier is kept in local storage only to find the same cart after a refresh; all cart items and quantities are stored in MongoDB's `carts` collection. Placing an order saves the ordered item snapshots, quantities, prices, total, and timestamp in the `orders` collection, then clears the saved cart.

## API endpoints

- `GET /api/menu` — fetch menu items
- `POST /api/carts` — create or retrieve a cart with `{ "cartId": "..." }`
- `GET /api/carts/:cartId` — fetch a cart
- `POST /api/carts/:cartId/items` — add an item
- `PATCH /api/carts/:cartId/items/:menuItemId` — change a quantity
- `DELETE /api/carts/:cartId/items/:menuItemId` — remove an item
- `DELETE /api/carts/:cartId/items` — clear a cart
- `POST /api/orders` — create an order from `{ "cartId": "..." }`

## Added packages

- `express` provides the REST API server.
- `mongoose` connects to MongoDB and defines the menu, cart, and order models.
- `dotenv` reads the MongoDB connection string from `.env`.
- `cors` permits the Vite frontend to call the API when it runs on a separate origin.
