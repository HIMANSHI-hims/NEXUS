
import './Users.css';

function Users() {
  const users = [
    {
      id: 1,
      name: 'Himanshi',
      email: 'himanshi@nexus.com',
      role: 'Customer',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Alex',
      email: 'alex@nexus.com',
      role: 'Customer',
      status: 'Active'
    }
  ];

  return (
    <div className="users-page">

      {/* Page Heading */}
      <div className="users-heading">
        <h1>User Management</h1>
        <p>Manage and monitor registered NEXUS users.</p>
      </div>

      {/* User Statistics */}
      <section className="user-summary">

        <div className="user-summary-card">
          <span>Total Users</span>
          <h2>{users.length}</h2>
        </div>

        <div className="user-summary-card">
          <span>Active Users</span>
          <h2>
            {users.filter(user => user.status === 'Active').length}
          </h2>
        </div>

        <div className="user-summary-card">
          <span>Account Type</span>
          <h2>Customer</h2>
        </div>

      </section>

      {/* User Records */}
      <section className="users-section">

        <div className="users-section-heading">
          <h2>Registered Users</h2>
          <p>User information managed by the User Service</p>
        </div>

        <div className="users-table-wrapper">

          <table className="users-table">

            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>#{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className="user-status">
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default Users;
