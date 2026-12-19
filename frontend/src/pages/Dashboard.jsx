
import { useEffect, useState } from 'react';
import './Dashboard.css';

import StatCard from '../components/StatCard';
import ServiceCard from '../components/ServiceCard';

import {
  getUsers,
  getOrders,
  getNotifications,
  createAdminOrder
} from '../services/api';

import useServiceHealth from '../hooks/useServiceHealth';

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Admin order form state
  const [orderData, setOrderData] = useState({
    name: '',
    email: '',
    product: '',
    amount: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState('');

  // Custom service health hook
  const {
    services,
    activeServices,
    loading: healthLoading,
    error: healthError
  } = useServiceHealth();

  // Fetch dashboard data
  useEffect(() => {
    async function fetchDashboardData() {
      const results = await Promise.allSettled([
        getUsers(),
        getOrders(),
        getNotifications()
      ]);

      const [usersResult, ordersResult, notificationsResult] = results;

      if (usersResult.status === 'fulfilled') {
        setUsers(usersResult.value.users || []);
      }

      if (ordersResult.status === 'fulfilled') {
        setOrders(ordersResult.value.orders || []);
      }

      if (notificationsResult.status === 'fulfilled') {
        setNotifications(
          notificationsResult.value.notifications || []
        );
      }

      if (results.some(result => result.status === 'rejected')) {
        setError('Some dashboard data is currently unavailable.');
      }

      setLoading(false);
    }

    fetchDashboardData();
  }, []);

  // Handle form input changes
  function handleOrderChange(event) {
    const { name, value } = event.target;

    setOrderData(previous => ({
      ...previous,
      [name]: value
    }));

    setOrderSuccess('');
    setError('');
  }

  // Create order through API Gateway
  async function handleCreateOrder(event) {
    event.preventDefault();

    setSubmitting(true);
    setError('');
    setOrderSuccess('');

    try {
      await createAdminOrder({
        name: orderData.name.trim(),
        email: orderData.email.trim(),
        product: orderData.product.trim(),
        amount: Number(orderData.amount)
      });

      setOrderSuccess('Order created successfully!');

      setOrderData({
        name: '',
        email: '',
        product: '',
        amount: ''
      });

      // Refresh order statistics and order data
      try {
        const updatedOrders = await getOrders();
        setOrders(updatedOrders.orders || []);
      } catch (refreshError) {
        console.error('Order refresh failed:', refreshError);
      }

    } catch (err) {
      setError(err.message || 'Unable to create order.');
    } finally {
      setSubmitting(false);
    }
  }

  // Find individual service status
  function getServiceStatus(serviceName) {
    const service = services.find(
      item => item.service === serviceName
    );

    return service ? service.status : 'Unavailable';
  }

  return (
    <div className="dashboard">

      {/* DASHBOARD HEADING */}
      <div className="dashboard-heading">
        <h1>Platform Overview</h1>
        <p>
          Monitor and manage your NEXUS cloud infrastructure and services.
        </p>
      </div>

      {error && <p className="dashboard-error">{error}</p>}
      {healthError && <p className="dashboard-error">{healthError}</p>}

      {/* STATISTICS */}
      <section className="stats-grid">

        <StatCard
          title="Total Users"
          value={loading ? '...' : users.length}
          description="Registered users"
        />

        <StatCard
          title="Total Orders"
          value={loading ? '...' : orders.length}
          description="Orders received"
        />

        <StatCard
          title="Active Services"
          value={healthLoading ? '...' : `${activeServices} / 4`}
          description="Refreshing every 5 seconds"
        />

        <StatCard
          title="Notifications"
          value={loading ? '...' : notifications.length}
          description="Notifications generated"
        />

      </section>

      {/* MICROSERVICES */}
      <section className="services-section">

        <div className="section-heading">
          <h2>Microservices</h2>
          <p>Automatic service health monitoring</p>
        </div>

        <div className="services-grid">

          <ServiceCard
            name="API Gateway"
            description="Central entry point for all requests"
            status={healthLoading ? 'Checking...' : getServiceStatus('API Gateway')}
            port="8000"
          />

          <ServiceCard
            name="User Service"
            description="Manages user information"
            status={healthLoading ? 'Checking...' : getServiceStatus('User Service')}
            port="8002"
          />

          <ServiceCard
            name="Order Service"
            description="Handles order management"
            status={healthLoading ? 'Checking...' : getServiceStatus('Order Service')}
            port="8003"
          />

          <ServiceCard
            name="Notification Service"
            description="Manages order notifications"
            status={healthLoading ? 'Checking...' : getServiceStatus('Notification Service')}
            port="8004"
          />

        </div>
      </section>

      {/* ADMIN ORDER CREATION */}
      <section className="admin-order-section">

        <div className="section-heading">
          <h2>Create New Order</h2>
          <p>
            Register a customer and create an order through the NEXUS API Gateway.
          </p>
        </div>

        <form
          className="admin-order-form"
          onSubmit={handleCreateOrder}
        >

          <div className="form-grid">

            <div className="form-group">
              <label htmlFor="customer-name">
                Customer Name
              </label>

              <input
                id="customer-name"
                type="text"
                name="name"
                placeholder="Enter customer name"
                value={orderData.name}
                onChange={handleOrderChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="customer-email">
                Customer Email
              </label>

              <input
                id="customer-email"
                type="email"
                name="email"
                placeholder="Enter customer email"
                value={orderData.email}
                onChange={handleOrderChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="order-product">
                Product Name
              </label>

              <input
                id="order-product"
                type="text"
                name="product"
                placeholder="Enter product name"
                value={orderData.product}
                onChange={handleOrderChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="order-amount">
                Amount
              </label>

              <input
                id="order-amount"
                type="number"
                name="amount"
                placeholder="Enter amount"
                min="1"
                step="1"
                value={orderData.amount}
                onChange={handleOrderChange}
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

          {orderSuccess && (
            <p className="order-success">
              {orderSuccess}
            </p>
          )}

        </form>

      </section>

    </div>
  );
}

export default Dashboard;
