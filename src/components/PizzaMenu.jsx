import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredPizzas, selectSelectedCategory, setSelectedCategory } from '../store/slices/pizzaSlice';
import PizzaCard from './PizzaCard';

const PizzaMenu = () => {
  const dispatch = useDispatch();
  const pizzas = useSelector(selectFilteredPizzas);
  const selectedCategory = useSelector(selectSelectedCategory);

  const categories = [
    { value: 'all', label: 'All Pizzas' },
    { value: 'classic', label: 'Classic' },
    { value: 'spicy', label: 'Spicy' },
    { value: 'thick-crust', label: 'Thick Crust' },
    { value: 'thin-crust', label: 'Thin Crust' },
  ];

  return (
    <div className="pizza-menu">
      <div className="menu-header">
        <h2>Our Pizza Menu</h2>
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category.value}
              className={`category-btn ${selectedCategory === category.value ? 'active' : ''}`}
              onClick={() => dispatch(setSelectedCategory(category.value))}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
      <div className="pizza-grid">
        {pizzas.map((pizza) => (
          <PizzaCard key={pizza.id} pizza={pizza} />
        ))}
      </div>
    </div>
  );
};

export default PizzaMenu;

