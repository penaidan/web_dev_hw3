export default function MenuItem({ item, onAddToCart, isCartUpdating }) {
  return (
    <tr data-testid={`menu-item-${item.id}`}>
      <td className="border border-neutral-300 p-4 text-center max-sm:px-2 max-sm:py-3">{item.name}</td>
      <td className="border border-neutral-300 p-4 text-center max-sm:px-2 max-sm:py-3">
        ${item.price.toFixed(2)}
      </td>
      <td className="border border-neutral-300 p-4 text-center max-sm:px-2 max-sm:py-3">
        <button
          type="button"
          onClick={() => onAddToCart(item)}
          disabled={isCartUpdating}
          data-testid={`add-${item.id}`}
          className="m-0 rounded bg-neutral-950 px-4 py-2.5 text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60 max-sm:w-full"
        >
          Add
        </button>
      </td>
    </tr>
  );
}
