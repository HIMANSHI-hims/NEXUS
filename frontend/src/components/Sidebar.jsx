
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sidebar-brand">
        <h2>NEXUS</h2>
        <span>Cloud Management</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">

        <p className="nav-heading">MAIN MENU</p>

        <NavLink to="/" end className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          Dashboard
        </NavLink>

        <NavLink to="/infrastructure" className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          Infrastructure
        </NavLink>

        <NavLink to="/orders" className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          Orders
        </NavLink>

        <NavLink to="/users" className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          Users
        </NavLink>

        <NavLink to="/logs" className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }>
          System Logs
        </NavLink>

      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <span>Platform Status</span>
        <p>● All Systems Operational</p>
      </div>

    </aside>
  );
}

export default Sidebar;
