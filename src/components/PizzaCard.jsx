import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';

const PizzaCard = ({ pizza }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ pizza, quantity: 1 }));
  };

  return (
    <div className="pizza-card">
      <div className="pizza-image-container">
        <img src={pizza.image} alt={pizza.name} className="pizza-image" />
      </div>
      <div className="pizza-info">
        <h3 className="pizza-name">{pizza.name}</h3>
        <p className="pizza-description">{pizza.description}</p>
        <div className="pizza-footer">
          <span className="pizza-price">PHP {pizza.price.toFixed(2)}</span>
          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;

