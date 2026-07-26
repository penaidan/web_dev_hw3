export function formatCart(cart) {
  return {
    cartId: cart.cartId,
    items: cart.items.map((item) => ({
      id: item.menuItemId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
    updatedAt: cart.updatedAt,
  };
}

export function getPositiveQuantity(value) {
  const quantity = Number.parseInt(value, 10);
  return Number.isInteger(quantity) && quantity > 0 ? quantity : null;
}

export function isValidCartId(cartId) {
  return typeof cartId === 'string' && cartId.length > 0 && cartId.length <= 120;
}
