import CartItem from './CartItem';

export default function ShoppingCart({
  cart,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart,
  onPlaceOrder,
  isCartUpdating,
  error,
  message,
}) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="mx-auto mt-9 max-w-[700px] rounded-lg border border-neutral-300 bg-white p-6 shadow-[0_4px_10px_rgba(0,0,0,0.08)] max-sm:p-5">
      <h2 className="mb-4 text-2xl font-bold">Your Cart</h2>

      <div className="grid gap-3">
        {cart.length === 0 ? (
          <p className="m-0 text-neutral-600">Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemoveItem={onRemoveItem}
              onUpdateQuantity={onUpdateQuantity}
              isCartUpdating={isCartUpdating}
            />
          ))
        )}
      </div>

      {error && <p className="mt-4 text-red-800" role="alert">{error}</p>}
      {message && <p className="mt-4 text-green-800" role="status">{message}</p>}

      <div className="mt-5 flex items-center justify-between gap-4 border-t-2 border-neutral-950 pt-5 max-sm:flex-col max-sm:items-stretch">
        <strong>Total: ${total.toFixed(2)}</strong>
        <div className="flex gap-3 max-sm:flex-col">
          <button
            type="button"
            onClick={onClearCart}
            disabled={isCartUpdating || cart.length === 0}
            className="m-0 rounded bg-neutral-950 px-4 py-2.5 text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 max-sm:w-full"
          >
            Clear Cart
          </button>
          <button
            type="button"
            onClick={onPlaceOrder}
            disabled={isCartUpdating || cart.length === 0}
            className="m-0 rounded bg-neutral-950 px-4 py-2.5 text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 max-sm:w-full"
          >
            {isCartUpdating ? 'Saving...' : 'Place Order'}
          </button>
        </div>
      </div>
    </section>
  );
}
