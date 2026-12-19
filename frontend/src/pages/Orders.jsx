
import { useState, useEffect } from 'react';
import { getOrders, createAdminOrder } from '../services/api';
import './Orders.css';

function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    product: '',
    amount: ''
  });

  // Fetch orders from backend
async function fetchOrders() {
  try {
    const data = await getOrders();

    setOrders(data.orders || []);
    setError('');
  } catch (err) {
    setError('Unable to fetch orders.');
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    fetchOrders();
  }, []);

  // Handle form input
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(previous => ({
      ...previous,
      [name]: value
    }));
  }

  // Create order
  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitting(true);
    setMessage('');
    setError('');

    try {
      const response = await createAdminOrder({
        ...formData,
        amount: Number(formData.amount)
      });

      setMessage(
        `Order #${response.order.order_id} created successfully!`
      );

      setFormData({
        name: '',
        email: '',
        product: '',
        amount: ''
      });

      await fetchOrders();

    } catch (err) {
      setError(err.message || 'Unable to create order.');
    } finally {
      setSubmitting(false);
    }
  }

  // Calculate summary values
  const totalRevenue = orders.reduce(
  (total, order) => total + Number(order.amount || 0),
  0
);

  return (
    <div className="orders-page">

      <div className="orders-heading">
        <h1>Order Management</h1>
        <p>View and manage customer orders across NEXUS.</p>
      </div>

      {/* Order Summary */}
      <div className="order-summary">

        <div className="order-summary-card">
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
        </div>

        <div className="order-summary-card">
          <span>Total Revenue</span>
          <h2>₹{totalRevenue.toLocaleString('en-IN')}</h2>
        </div>

        <div className="order-summary-card">
          <span>Customer Records</span>
          <h2>Managed</h2>
        </div>

      </div>

      {/* Create Order Form */}
      <section className="create-order-section">

        <div className="orders-section-heading">
          <h2>Create New Order</h2>
          <p>Enter customer and order details to create an order.</p>
        </div>

        <form className="create-order-form" onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter customer name"
                required
              />
            </div>

            <div className="form-group">
              <label>Customer Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter customer email"
                required
              />
            </div>

            <div className="form-group">
              <label>Product</label>
              <input
                type="text"
                name="product"
                value={formData.product}
                onChange={handleChange}
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="form-group">
              <label>Amount (₹)</label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                min="1"
                required
              />
            </div>

          </div>

          <button
            type="submit"
            className="create-order-button"
            disabled={submitting}
          >
            {submitting ? 'Creating Order...' : 'Create Order'}
          </button>

          {message && <p className="success-message">{message}</p>}
          {error && <p className="error-message">{error}</p>}

        </form>

      </section>

      {/* Orders Table */}
      <section className="orders-section">

        <div className="orders-section-heading">
          <h2>Recent Orders</h2>
          <p>Order records retrieved from the database.</p>
        </div>

        <div className="orders-table-wrapper">

          <table className="orders-table">

            <thead>
              <tr>
                <th>Order ID</th>
                <th>User ID</th>
                <th>Product</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="4">Loading orders...</td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="4">No orders found.</td>
                </tr>
              ) : (
                orders.map(order => (
                  <tr key={order.order_id}>
                    <td>#{order.order_id}</td>
                    <td>{order.user_id}</td>
                    <td>{order.product}</td>
                    <td>₹{Number(order.amount).toLocaleString('en-IN')}</td>
                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default Orders;
