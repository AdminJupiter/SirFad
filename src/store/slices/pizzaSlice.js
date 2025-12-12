import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  pizzas: [
    {
      id: 1,
      name: 'Italian Pizza',
      description: 'Classic Italian style with fresh mozzarella, basil, and tomato sauce',
      price: 12.99,
      image: '/src/assets/italian-pizza.jpg',
      category: 'classic',
    },
    {
      id: 2,
      name: 'Mexican Pizza',
      description: 'Spicy Mexican style with jalapeños, ground beef, and cheddar cheese',
      price: 14.99,
      image: '/src/assets/mexican.jpg',
      category: 'spicy',
    },
    {
      id: 3,
      name: 'New York Style',
      description: 'Large, foldable slices with classic New York toppings',
      price: 15.99,
      image: '/src/assets/new-york-style-pizza.jpg',
      category: 'classic',
    },
    {
      id: 4,
      name: 'Sicilian Pizza',
      description: 'Thick, square-cut pizza with rich tomato sauce and cheese',
      price: 16.99,
      image: '/src/assets/sicilian.jpg',
      category: 'thick-crust',
    },
    {
      id: 5,
      name: 'St. Louis Style',
      description: 'Thin, cracker-like crust with Provel cheese blend',
      price: 13.99,
      image: '/src/assets/St-Louis.jpg',
      category: 'thin-crust',
    },
  ],
  selectedCategory: 'all',
  loading: false,
  error: null,
};

const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setSelectedCategory, setLoading, setError } = pizzaSlice.actions;

export const selectAllPizzas = (state) => state.pizza.pizzas;
export const selectPizzaById = (state, id) => 
  state.pizza.pizzas.find((pizza) => pizza.id === id);
export const selectFilteredPizzas = (state) => {
  const { pizzas, selectedCategory } = state.pizza;
  if (selectedCategory === 'all') {
    return pizzas;
  }
  return pizzas.filter((pizza) => pizza.category === selectedCategory);
};
export const selectSelectedCategory = (state) => state.pizza.selectedCategory;

export default pizzaSlice.reducer;

