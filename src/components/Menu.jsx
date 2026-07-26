import MenuItem from './MenuItem';
import ShoppingCart from './ShoppingCart';

export default function Menu({
  menuItems,
  cart,
  isMenuLoading,
  isCartUpdating,
  cartError,
  cartMessage,
  onAddToCart,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart,
  onPlaceOrder,
}) {
  return (
    <main className="mx-auto max-w-5xl px-5 pt-6">
      <h1 className="mb-5 text-2xl font-bold">Our Menu</h1>

      <div className="overflow-x-auto">
        <table className="mx-auto w-full max-w-[700px] border-collapse bg-white shadow-[0_4px_10px_rgba(0,0,0,0.1)]">
          <thead>
            <tr>
              <th className="border border-neutral-300 bg-neutral-950 p-4 text-center text-white max-sm:px-2 max-sm:py-3">
                Item
              </th>
              <th className="border border-neutral-300 bg-neutral-950 p-4 text-center text-white max-sm:px-2 max-sm:py-3">
                Price
              </th>
              <th className="border border-neutral-300 bg-neutral-950 p-4 text-center text-white max-sm:px-2 max-sm:py-3">
                Add to Cart
              </th>
            </tr>
          </thead>
          <tbody>
            {isMenuLoading && (
              <tr>
                <td colSpan="3" className="border border-neutral-300 p-4 text-center text-neutral-600">
                  Loading menu...
                </td>
              </tr>
            )}
            {!isMenuLoading && menuItems.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                onAddToCart={onAddToCart}
                isCartUpdating={isCartUpdating}
              />
            ))}
          </tbody>
        </table>
      </div>

      <ShoppingCart
        cart={cart}
        onRemoveItem={onRemoveItem}
        onUpdateQuantity={onUpdateQuantity}
        onClearCart={onClearCart}
        onPlaceOrder={onPlaceOrder}
        isCartUpdating={isCartUpdating}
        error={cartError}
        message={cartMessage}
      />
    </main>
  );
}
