import { useAppContext } from '../context/AppContext';

const Orders = () => {
  const { orders } = useAppContext();

  if (orders.length === 0) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center p-8 text-center min-h-[50vh]">
        <h2 className="text-3xl font-bold text-gray-300">No placed orders</h2>
        <p className="text-gray-500 mt-4">Place an order to see it here!</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h2 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500">
        Order History
      </h2>
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="glass-card p-6 rounded-2xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
              <div>
                <p className="text-sm text-gray-400">Order ID: #{order.id}</p>
                <p className="text-sm text-gray-400">Placed on: {order.date}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">Total Price</p>
                <p className="text-2xl font-bold text-purple-300">${order.total.toFixed(2)}</p>
              </div>
            </div>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs">
                      {item.quantity}
                    </span>
                    <p>{item.name}</p>
                  </div>
                  <p className="text-gray-300">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-center">
               <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 text-sm rounded-full border border-green-500/30">
                 Order Processed Successfully
               </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
