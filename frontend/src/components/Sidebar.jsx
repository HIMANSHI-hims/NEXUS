import './Sidebar.css';
function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <h2>NEXUS</h2>
        <span>Cloud Management</span>
      </div>

      <nav className="sidebar-nav">

        <p className="nav-heading">MAIN MENU</p>

        <a href="/" className="nav-link active">
          Dashboard
        </a>

        <a href="/infrastructure" className="nav-link">
          Infrastructure
        </a>

        <a href="/orders" className="nav-link">
          Orders
        </a>

        <a href="/users" className="nav-link">
          Users
        </a>

        <a href="/logs" className="nav-link">
          System Logs
        </a>

      </nav>

      <div className="sidebar-footer">
        <span>Platform Status</span>
        <p>● All Systems Operational</p>
      </div>

    </aside>
  );
}

export default Sidebar;
