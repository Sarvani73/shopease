import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils';

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');

  const handlePlaceOrder = async () => {
    setPlacing(true);
    setError('');
    try {
      const items = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      }));

      await api.post('/orders', { items, totalPrice: cartTotal });
      clearCart();
      navigate('/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    }
    setPlacing(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-slate-800">Checkout</h1>

      <div className="bg-white rounded-lg shadow p-4 mb-4 divide-y">
        {cartItems.map((item) => (
          <div key={item._id} className="flex justify-between py-2">
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
      </div>

      <p className="text-xl font-bold text-slate-900 mb-4">Total: {formatPrice(cartTotal)}</p>

      <p className="text-sm text-slate-500 mb-4">
        This is a demo checkout — no real payment is processed. Clicking "Place Order" simply
        records the order in the database.
      </p>

      {error && <p className="text-red-500 mb-3">{error}</p>}

      <button
        onClick={handlePlaceOrder}
        disabled={placing}
        className="bg-slate-900 text-white px-6 py-2 rounded disabled:opacity-50"
      >
        {placing ? 'Placing order...' : 'Place Order'}
      </button>
    </div>
  );
}
