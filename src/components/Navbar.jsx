import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const { cart, orders } = useAppContext();
  
  return (
    <nav className="sticky top-0 z-50 glass-card px-6 py-4 flex justify-between items-center rounded-b-xl mx-4 mt-2">
      <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500">
        FoodSpace
      </Link>
      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:text-purple-400 transition-colors">Home</Link>
        <Link to="/menu" className="hover:text-purple-400 transition-colors">Menu</Link>
        <Link to="/cart" className="hover:text-purple-400 transition-colors relative">
          Cart
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-blue-600 text-xs rounded-full px-1.5 py-0.5">
              {cart.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          )}
        </Link>
        <Link to="/orders" className="hover:text-purple-400 transition-colors relative">
          Orders
          {orders.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-purple-600 text-xs rounded-full px-1.5 py-0.5">
              {orders.length}
            </span>
          )}
        </Link>
        <Link to="/login" className="px-5 py-2 bg-purple-600 hover:bg-purple-700 rounded-full font-medium transition-all hover:animate-glow">
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
