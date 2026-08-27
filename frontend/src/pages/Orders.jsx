import { useEffect, useState } from 'react';
import api from '../api';
import { formatPrice } from '../utils';

const STATUS_STEPS = ['pending', 'processing', 'shipped', 'delivered'];

function StatusTracker({ status }) {
  const currentIndex = STATUS_STEPS.indexOf(status);
  return (
    <div className="flex items-center gap-1 my-3">
      {STATUS_STEPS.map((step, idx) => (
        <div key={step} className="flex items-center flex-1">
          <div className="flex flex-col items-center flex-1">
            <div
              className={`w-3 h-3 rounded-full ${
                idx <= currentIndex ? 'bg-[var(--color-forest)]' : 'bg-[var(--color-line)]'
              }`}
            />
            <span
              className={`text-[10px] uppercase tracking-wide mt-1 ${
                idx <= currentIndex ? 'text-[var(--color-forest)]' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              {step}
            </span>
          </div>
          {idx < STATUS_STEPS.length - 1 && (
            <div
              className={`h-0.5 flex-1 -mt-4 ${
                idx < currentIndex ? 'bg-[var(--color-forest)]' : 'bg-[var(--color-line)]'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/orders/myorders')
      .then(({ data }) => setOrders(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-6 text-[var(--color-ink-muted)]">Loading orders...</p>;

  if (orders.length === 0) {
    return <p className="p-6 text-[var(--color-ink-muted)]">You haven't placed any orders yet.</p>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="font-display text-2xl font-bold mb-4 text-[var(--color-ink)]">My Orders</h1>

      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-[var(--color-card)] border border-[var(--color-line)] rounded-sm p-4">
            <div className="flex justify-between text-sm text-[var(--color-ink-muted)] mb-1">
              <span>Order #{order._id.slice(-6)}</span>
              <span>{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>

            <StatusTracker status={order.status} />

            <div className="divide-y divide-[var(--color-line)]">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between py-1 text-sm">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end items-center mt-2 pt-2 border-t border-[var(--color-line)]">
              <span className="font-bold price-tag">{formatPrice(order.totalPrice)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
