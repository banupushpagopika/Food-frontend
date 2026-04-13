import { useAppContext } from '../context/AppContext';

const Cart = () => {
  const { cart, removeFromCart, placeOrder } = useAppContext();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center p-8 text-center min-h-[50vh]">
        <h2 className="text-3xl font-bold text-gray-300">Cart is empty</h2>
        <p className="text-gray-500 mt-4">Add some out-of-this-world items to your cart!</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h2 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500">
        Your Cart
      </h2>
      <div className="space-y-4 mb-8">
        {cart.map((item) => (
          <div key={item.id} className="glass-card flex items-center justify-between p-4 rounded-xl">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
              <div>
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="text-purple-300">${item.price.toFixed(2)} x {item.quantity}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <p className="text-xl font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="px-4 py-2 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="glass-card p-6 rounded-xl flex justify-between items-center bg-white/5">
        <div>
          <p className="text-gray-400 text-sm">Total Amount</p>
          <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
            ${total.toFixed(2)}
          </p>
        </div>
        <button 
          onClick={placeOrder}
          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 rounded-xl font-bold text-lg shadow-lg transition-all"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Cart;
