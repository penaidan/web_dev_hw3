import { useEffect, useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Navbar from './components/Navbar';
import {
  addCartItem,
  clearCart,
  createOrder,
  getBrowserCartId,
  getMenuItems,
  getOrCreateCart,
  removeCartItem,
  updateCartItemQuantity,
} from './services/api';

const pages = ['home', 'menu', 'about', 'contact'];

function getPageFromHash() {
  const hashPage = window.location.hash.replace('#', '');
  return pages.includes(hashPage) ? hashPage : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartId, setCartId] = useState('');
  const [isMenuLoading, setIsMenuLoading] = useState(true);
  const [isCartUpdating, setIsCartUpdating] = useState(false);
  const [cartError, setCartError] = useState('');
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    const handleHashChange = () => setCurrentPage(getPageFromHash());

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    let isCurrent = true;

    async function loadRestaurantData() {
      try {
        const browserCartId = getBrowserCartId();
        const [savedMenuItems, savedCart] = await Promise.all([
          getMenuItems(),
          getOrCreateCart(browserCartId),
        ]);

        if (!isCurrent) return;

        setMenuItems(savedMenuItems);
        setCart(savedCart.items);
        setCartId(browserCartId);
      } catch (error) {
        if (isCurrent) {
          setCartError(error.message);
        }
      } finally {
        if (isCurrent) {
          setIsMenuLoading(false);
        }
      }
    }

    loadRestaurantData();
    return () => {
      isCurrent = false;
    };
  }, []);

  const navigate = (page) => {
    window.location.hash = page;
    setCurrentPage(page);
  };

  const updateSavedCart = async (update) => {
    if (!cartId) {
      setCartError('Your cart is still loading. Please try again in a moment.');
      return false;
    }

    setCartError('');
    setCartMessage('');
    setIsCartUpdating(true);

    try {
      const savedCart = await update(cartId);
      setCart(savedCart.items);
      return true;
    } catch (error) {
      setCartError(error.message);
      return false;
    } finally {
      setIsCartUpdating(false);
    }
  };

  const addToCart = (item) => {
    updateSavedCart((savedCartId) => addCartItem(savedCartId, item.id));
  };

  const updateQuantity = (id, quantity) => {
    const nextQuantity = Math.max(1, Number.parseInt(quantity, 10) || 1);
    updateSavedCart((savedCartId) => updateCartItemQuantity(savedCartId, id, nextQuantity));
  };

  const removeItem = (id) => {
    updateSavedCart((savedCartId) => removeCartItem(savedCartId, id));
  };

  const clearSavedCart = () => {
    updateSavedCart((savedCartId) => clearCart(savedCartId));
  };

  const placeOrder = async () => {
    if (!cartId) {
      setCartError('Your cart is still loading. Please try again in a moment.');
      return;
    }

    setCartError('');
    setCartMessage('');
    setIsCartUpdating(true);

    try {
      const order = await createOrder(cartId);
      setCart([]);
      setCartMessage(`Order placed successfully. Total: $${order.totalCost.toFixed(2)}`);
    } catch (error) {
      setCartError(error.message);
    } finally {
      setIsCartUpdating(false);
    }
  };

  const renderPage = () => {
    if (currentPage === 'menu') {
      return (
        <Menu
          menuItems={menuItems}
          cart={cart}
          isMenuLoading={isMenuLoading}
          isCartUpdating={isCartUpdating}
          cartError={cartError}
          cartMessage={cartMessage}
          onAddToCart={addToCart}
          onRemoveItem={removeItem}
          onUpdateQuantity={updateQuantity}
          onClearCart={clearSavedCart}
          onPlaceOrder={placeOrder}
        />
      );
    }

    if (currentPage === 'about') {
      return <About />;
    }

    if (currentPage === 'contact') {
      return <Contact />;
    }

    return (
      <>
        <Hero />
        <Gallery />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-neutral-100 font-sans text-neutral-900">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      {renderPage()}
      <Footer showSocial={currentPage === 'home'} />
    </div>
  );
}
