
import { useEffect, useState } from 'react';

import './Users.css';
import { getUsers } from '../services/api';

function Users() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    async function fetchUsers() {

      try {
        const data = await getUsers();
        setUsers(data.users || []);

      } catch (err) {
        console.error('Users loading error:', err);
        setError('Unable to fetch users from the server.');

      } finally {
        setLoading(false);
      }
    }

    fetchUsers();

  }, []);

  return (
    <div className="users-page">

      {/* Page Heading */}
      <div className="users-heading">
        <h1>User Management</h1>
        <p>Manage and monitor registered NEXUS users.</p>
      </div>

      {/* Error Message */}
      {error && (
        <p className="users-error">{error}</p>
      )}

      {/* User Statistics */}
      <section className="user-summary">

        <div className="user-summary-card">
          <span>Total Users</span>
          <h2>{loading ? '...' : users.length}</h2>
        </div>

        <div className="user-summary-card">
          <span>Active Users</span>
          <h2>{loading ? '...' : users.length}</h2>
        </div>

        <div className="user-summary-card">
          <span>Service</span>
          <h2>User Service</h2>
        </div>

      </section>

      {/* User Records */}
      <section className="users-section">

        <div className="users-section-heading">
          <h2>Registered Users</h2>
          <p>User information retrieved from the User Service</p>
        </div>

        <div className="users-table-wrapper">

          <table className="users-table">

            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td colSpan="2">Loading users...</td>
                </tr>

              ) : error ? (

                <tr>
                  <td colSpan="2">Unable to load records.</td>
                </tr>

              ) : users.length === 0 ? (

                <tr>
                  <td colSpan="2">No users found.</td>
                </tr>

              ) : (

                users.map(user => (
                  <tr key={user.id}>
                    <td>#{user.id}</td>
                    <td>{user.name}</td>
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

export default Users;
