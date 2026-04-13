import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const INITIAL_FOODS = [
  { id: 1, name: "Neon Classic Burger", price: 12.99, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Cyberpunk Pizza", price: 18.50, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Galactic Fries", price: 5.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREiSJpo8I_9DZCjKE7Ujg_77-pZp13NAoIrw&s" },
  { id: 4, name: " Veg Momos", price: 7.50, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFf_jUOHz-BqpI03ayJjbzXg6JlIHKpXUEiQ&s" },
];

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const { addToCart } = useAppContext();

  useEffect(() => {
    // Simulate fetching data
    setFoods(INITIAL_FOODS);
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500">
        Our Menu
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {foods.map((food) => (
          <div key={food.id} className="glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] group">
            <div className="h-48 overflow-hidden">
              <img 
                src={food.image} 
                alt={food.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-white mb-2">{food.name}</h3>
              <p className="text-purple-300 font-semibold text-lg mb-4">${food.price.toFixed(2)}</p>
              <button 
                onClick={() => addToCart(food)}
                className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-lg font-medium transition-all"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
