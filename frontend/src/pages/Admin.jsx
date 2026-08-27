import { useEffect, useState } from 'react';
import api from '../api';
import { formatPrice } from '../utils';

const emptyForm = { name: '', description: '', price: '', category: '', imageUrl: '', stock: '' };

export default function Admin() {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const loadProducts = () => api.get('/products').then(({ data }) => setProducts(data));
  const loadOrders = () => api.get('/orders').then(({ data }) => setOrders(data));

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post('/products', payload);
      }
      setForm(emptyForm);
      setEditingId(null);
      loadProducts();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      imageUrl: product.imageUrl,
      stock: product.stock,
    });
    setEditingId(product._id);
  };

  const handleDelete = async (id) => {
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  const handleStatusChange = async (orderId, status) => {
    await api.put(`/orders/${orderId}/status`, { status });
    loadOrders();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-slate-800">Admin Panel</h1>

      <div className="flex gap-4 mb-6 border-b">
        <button
          onClick={() => setTab('products')}
          className={`pb-2 ${tab === 'products' ? 'border-b-2 border-slate-900 font-semibold' : 'text-slate-500'}`}
        >
          Products
        </button>
        <button
          onClick={() => setTab('orders')}
          className={`pb-2 ${tab === 'orders' ? 'border-b-2 border-slate-900 font-semibold' : 'text-slate-500'}`}
        >
          Orders
        </button>
      </div>

      {tab === 'products' && (
        <div className="grid md:grid-cols-2 gap-6">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4 flex flex-col gap-3">
            <h2 className="font-semibold text-slate-800">
              {editingId ? 'Edit Product' : 'Add Product'}
            </h2>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required className="border rounded px-3 py-2" />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required className="border rounded px-3 py-2" />
            <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required className="border rounded px-3 py-2" />
            <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required className="border rounded px-3 py-2" />
            <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} className="border rounded px-3 py-2" />
            <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} required className="border rounded px-3 py-2" />
            {formError && <p className="text-red-500 text-sm">{formError}</p>}
            <button type="submit" className="bg-slate-900 text-white py-2 rounded">
              {editingId ? 'Update Product' : 'Add Product'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setForm(emptyForm);
                  setEditingId(null);
                }}
                className="text-sm text-slate-500"
              >
                Cancel edit
              </button>
            )}
          </form>

          <div className="bg-white rounded-lg shadow divide-y max-h-[500px] overflow-y-auto">
            {products.map((p) => (
              <div key={p._id} className="p-3 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-slate-800">{p.name}</p>
                  <p className="text-sm text-slate-500">
                    {formatPrice(p.price)} · stock: {p.stock}
                  </p>
                </div>
                <div className="flex gap-2 text-sm">
                  <button onClick={() => handleEdit(p)} className="text-blue-600 hover:underline">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:underline">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white rounded-lg shadow divide-y">
          {orders.length === 0 ? (
            <p className="p-4 text-slate-500">No orders yet.</p>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="p-4">
                <div className="flex justify-between text-sm text-slate-500 mb-1">
                  <span>
                    {order.user?.name} ({order.user?.email})
                  </span>
                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    className="text-xs uppercase bg-slate-100 px-2 py-1 rounded border-0"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                  </select>
                  <span className="font-bold">{formatPrice(order.totalPrice)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
