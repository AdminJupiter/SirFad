import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PizzaMenu from './components/PizzaMenu';
import Cart from './components/Cart';
import CheckoutForm from './components/CheckoutForm';
import OrderConfirmation from './components/OrderConfirmation';
import Carousel from './components/Carousel';
import {
  selectCartTotalQuantity,
  selectCartItems,
} from './store/slices/cartSlice';
import { selectCurrentOrder, clearCurrentOrder } from './store/slices/orderSlice';
import './App.css';

const App = () => {
  const dispatch = useDispatch();
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const cartItems = useSelector(selectCartItems);
  const currentOrder = useSelector(selectCurrentOrder);
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    if (totalQuantity > 0) {
      setShowCheckout(true);
    }
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
  };

  const handleResetOrder = () => {
    dispatch(clearCurrentOrder());
    setShowCheckout(false);
  };

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">Hand-crafted • Wood-fired • Delivered fast</p>
          <h1>
            Rizza Pizza Kitchen <span>+</span> Redux Ordering
          </h1>
          <Carousel />
          <p className="hero-subtitle">
            Build your dream pizza lineup, manage your cart, and check out with a
            seamless Redux-powered flow.
          </p>
          <div className="hero-stats">
            <div>
              <strong>{cartItems.length}</strong>
              <span>Unique pizzas selected</span>
            </div>
            <div>
              <strong>{totalQuantity}</strong>
              <span>Total pies in cart</span>
            </div>
            <div>
              <strong>15 min</strong>
              <span>Avg. delivery time</span>
            </div>
          </div>
          <button className="primary-cta" onClick={handleCheckout} disabled={!totalQuantity}>
            {totalQuantity ? 'Checkout your cart' : 'Add a pizza to start'}
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="menu-panel">
          <PizzaMenu />
        </section>
        <aside className="cart-panel">
          <Cart onCheckout={handleCheckout} />

          {currentOrder ? (
            <OrderConfirmation order={currentOrder} onReset={handleResetOrder} />
          ) : (
            showCheckout && (
              <CheckoutForm onClose={handleCloseCheckout} onSuccess={handleCloseCheckout} />
            )
          )}
        </aside>
      </main>
    </div>
  );
};

export default App;