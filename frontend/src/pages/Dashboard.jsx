
import { useEffect, useState } from 'react';

import './Dashboard.css';
import StatCard from '../components/StatCard';
import ServiceCard from '../components/ServiceCard';

import {
  getUsers,
  getOrders,
  getNotifications,
  getGatewayHealth
} from '../services/api';

function Dashboard() {

  // Store backend data
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [gatewayStatus, setGatewayStatus] = useState('Checking...');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch data when Dashboard loads
  useEffect(() => {

    async function fetchDashboardData() {

      try {
        const [
          usersData,
          ordersData,
          notificationsData,
          healthData
        ] = await Promise.all([
          getUsers(),
          getOrders(),
          getNotifications(),
          getGatewayHealth()
        ]);

        setUsers(usersData.users || []);
        setOrders(ordersData.orders || []);
        setNotifications(notificationsData.notifications || []);

        setGatewayStatus(
          healthData.status === 'healthy' ? 'Running' : 'Unavailable'
        );

      } catch (err) {
        console.error('Dashboard loading error:', err);
        setError('Unable to fetch backend data.');
        setGatewayStatus('Unavailable');

      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();

  }, []);

  return (
    <div className="dashboard">

      {/* Page Heading */}
      <div className="dashboard-heading">
        <h1>Platform Overview</h1>
        <p>Monitor your NEXUS cloud infrastructure and services.</p>
      </div>

      {/* Error Message */}
      {error && (
        <p className="dashboard-error">{error}</p>
      )}

      {/* Statistics Section */}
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
          value={loading ? '...' : gatewayStatus === 'Running' ? '1 / 4' : '0 / 4'}
          description="Gateway health checked"
        />

        <StatCard
          title="Notifications"
          value={loading ? '...' : notifications.length}
          description="Notifications generated"
        />

      </section>

      {/* Services Section */}
      <section className="services-section">

        <div className="section-heading">
          <h2>Microservices</h2>
          <p>Overview of your NEXUS services</p>
        </div>

        <div className="services-grid">

          <ServiceCard
            name="API Gateway"
            description="Central entry point for all requests"
            status={gatewayStatus === 'Running' ? 'Running' : 'Stopped'}
            port="8000"
          />

          <ServiceCard
            name="User Service"
            description="Manages user information"
            status="Running"
            port="8002"
          />

          <ServiceCard
            name="Order Service"
            description="Handles order management"
            status="Running"
            port="8003"
          />

          <ServiceCard
            name="Notification Service"
            description="Manages order notifications"
            status="Running"
            port="8004"
          />

        </div>

      </section>

    </div>
  );
}

export default Dashboard;
