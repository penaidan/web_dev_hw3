export default function CartItem({ item, onRemoveItem, onUpdateQuantity, isCartUpdating }) {
  return (
    <div
      className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-3 border-b border-neutral-200 py-3 last:border-b-0 max-sm:grid-cols-1 max-sm:gap-1.5"
      data-testid={`cart-item-${item.id}`}
    >
      <span className="font-bold">{item.name}</span>
      <span className="text-neutral-600">${item.price.toFixed(2)}</span>
      <label className="flex items-center gap-2 text-neutral-600 max-sm:justify-between">
        Qty:
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(event) => onUpdateQuantity(item.id, event.target.value)}
          disabled={isCartUpdating}
          data-testid={`quantity-${item.id}`}
          className="m-0 w-16 rounded border border-neutral-300 px-2 py-1 text-center text-neutral-900"
          aria-label={`Quantity for ${item.name}`}
        />
      </label>
      <button
        type="button"
        onClick={() => onRemoveItem(item.id)}
        disabled={isCartUpdating}
        data-testid={`remove-${item.id}`}
        className="m-0 rounded bg-red-900 px-4 py-2.5 text-white hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60 max-sm:w-full"
      >
        Remove
      </button>
    </div>
  );
}
