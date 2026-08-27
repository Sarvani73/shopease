import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!userInfo) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="p-6 max-w-3xl mx-auto text-center">
        <p className="text-slate-500 mb-4">Your cart is empty.</p>
        <Link to="/" className="text-slate-900 underline">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-slate-800">Your Cart</h1>

      <div className="bg-white rounded-lg shadow divide-y">
        {cartItems.map((item) => (
          <div key={item._id} className="flex items-center gap-4 p-4">
            <div className="flex-1">
              <p className="font-semibold text-slate-800">{item.name}</p>
              <p className="text-sm text-slate-500">{formatPrice(item.price)} each</p>
            </div>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQuantity(item._id, Number(e.target.value))}
              className="border border-slate-300 rounded px-2 py-1 w-16"
            />
            <p className="font-semibold w-20 text-right">
              {formatPrice(item.price * item.quantity)}
            </p>
            <button
              onClick={() => removeFromCart(item._id)}
              className="text-red-500 text-sm hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6">
        <p className="text-xl font-bold text-slate-900">Total: {formatPrice(cartTotal)}</p>
        <button onClick={handleCheckout} className="bg-slate-900 text-white px-6 py-2 rounded">
          Checkout
        </button>
      </div>
    </div>
  );
}
