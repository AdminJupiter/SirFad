import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems,
  selectCartTotalAmount,
  clearCart,
} from '../store/slices/cartSlice';
import { createOrder } from '../store/slices/orderSlice';

const CheckoutForm = ({ onClose, onSuccess }) => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotalAmount);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    instructions: '',
  });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!items.length) {
      setError('Add at least one pizza to place an order.');
      return;
    }

    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      setError('Name, phone, and delivery address are required.');
      return;
    }

    dispatch(
      createOrder({
        items,
        totalAmount,
        customerInfo: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          instructions: formData.instructions.trim(),
        },
      })
    );
    dispatch(clearCart());
    setError('');

    if (onSuccess) {
      onSuccess();
    }
  };

  return (
    <div className="checkout-card">
      <div className="checkout-header">
        <h3>Checkout</h3>
        <button type="button" className="ghost-btn" onClick={onClose}>
          Close
        </button>
      </div>
      <p className="checkout-subtitle">Enter your delivery details to place the order.</p>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input
            type="text"
            name="name"
            placeholder="Jane Doe"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        <label>
          Phone Number
          <input
            type="tel"
            name="phone"
            placeholder="(555) 012-3456"
            value={formData.phone}
            onChange={handleChange}
          />
        </label>
        <label>
          Delivery Address
          <textarea
            name="address"
            rows="3"
            placeholder="123 Pizza Street, Flavor Town"
            value={formData.address}
            onChange={handleChange}
          />
        </label>
        <label>
          Instructions (optional)
          <textarea
            name="instructions"
            rows="2"
            placeholder="Add extra napkins, ring the doorbell..."
            value={formData.instructions}
            onChange={handleChange}
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="primary-cta full-width">
          Place Order • PHP {totalAmount.toFixed(2)}
        </button>
      </form>
    </div>
  );
};

export default CheckoutForm;

