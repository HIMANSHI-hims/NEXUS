import './Topbar.css';
function Topbar() {
  return (
    <header className="topbar">

      <div className="topbar-title">
        <h2>Dashboard Overview</h2>
        <p>Monitor and manage your NEXUS platform</p>
      </div>

      <div className="topbar-info">
        <span className="system-indicator"></span>
        <span>System Online</span>
      </div>

    </header>
  );
}

export default Topbar;
