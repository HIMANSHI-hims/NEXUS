
import { useEffect, useState } from 'react';
import './Dashboard.css';

import StatCard from '../components/StatCard';
import ServiceCard from '../components/ServiceCard';

import {
  getUsers,
  getOrders,
  getNotifications
} from '../services/api';

import useServiceHealth from '../hooks/useServiceHealth';

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Using our custom hook
  const {
    services,
    activeServices,
    loading: healthLoading,
    error: healthError
  } = useServiceHealth();

  // Fetch dashboard data once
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

  // Find the status of an individual service
  function getServiceStatus(serviceName) {
    const service = services.find(
      item => item.service === serviceName
    );

    return service ? service.status : 'Unavailable';
  }

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <h1>Platform Overview</h1>
        <p>Monitor and manage your NEXUS cloud infrastructure and services.</p>
      </div>

      {error && <p className="dashboard-error">{error}</p>}
      {healthError && <p className="dashboard-error">{healthError}</p>}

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
    </div>
  );
}

export default Dashboard;
