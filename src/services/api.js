const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const CART_ID_STORAGE_KEY = 'restaurant-cart-id';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Unable to complete that request.');
  }

  return data;
}

function createCartId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `cart-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function getBrowserCartId() {
  try {
    const storedCartId = window.localStorage.getItem(CART_ID_STORAGE_KEY);
    if (storedCartId) return storedCartId;

    const cartId = createCartId();
    window.localStorage.setItem(CART_ID_STORAGE_KEY, cartId);
    return cartId;
  } catch {
    return createCartId();
  }
}

export function getMenuItems() {
  return request('/menu');
}

export function getOrCreateCart(cartId) {
  return request('/carts', {
    method: 'POST',
    body: JSON.stringify({ cartId }),
  });
}

export function addCartItem(cartId, menuItemId) {
  return request(`/carts/${encodeURIComponent(cartId)}/items`, {
    method: 'POST',
    body: JSON.stringify({ menuItemId, quantity: 1 }),
  });
}

export function updateCartItemQuantity(cartId, menuItemId, quantity) {
  return request(`/carts/${encodeURIComponent(cartId)}/items/${encodeURIComponent(menuItemId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ quantity }),
  });
}

export function removeCartItem(cartId, menuItemId) {
  return request(`/carts/${encodeURIComponent(cartId)}/items/${encodeURIComponent(menuItemId)}`, {
    method: 'DELETE',
  });
}

export function clearCart(cartId) {
  return request(`/carts/${encodeURIComponent(cartId)}/items`, { method: 'DELETE' });
}

export function createOrder(cartId) {
  return request('/orders', {
    method: 'POST',
    body: JSON.stringify({ cartId }),
  });
}
