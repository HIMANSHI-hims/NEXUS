
import './Logs.css';

function Logs() {
  const logs = [
    {
      id: 1,
      time: '21:30:12',
      service: 'API Gateway',
      event: 'Gateway started successfully',
      level: 'INFO'
    },
    {
      id: 2,
      time: '21:31:05',
      service: 'User Service',
      event: 'User records retrieved',
      level: 'INFO'
    },
    {
      id: 3,
      time: '21:32:18',
      service: 'Order Service',
      event: 'Order #101 retrieved',
      level: 'INFO'
    },
    {
      id: 4,
      time: '21:33:42',
      service: 'Notification Service',
      event: 'Notification service initialized',
      level: 'INFO'
    },
    {
      id: 5,
      time: '21:35:10',
      service: 'API Gateway',
      event: 'Incoming request processed',
      level: 'SUCCESS'
    },
    {
      id: 6,
      time: '21:36:25',
      service: 'Docker',
      event: 'All service containers running',
      level: 'SUCCESS'
    }
  ];

  return (
    <div className="logs-page">

      {/* Page Heading */}
      <div className="logs-heading">
        <h1>System Logs</h1>
        <p>Monitor events and activities across NEXUS services.</p>
      </div>

      {/* Log Summary */}
      <section className="logs-summary">

        <div className="logs-summary-card">
          <span>Total Events</span>
          <h2>{logs.length}</h2>
        </div>

        <div className="logs-summary-card">
          <span>Information</span>
          <h2>
            {logs.filter(log => log.level === 'INFO').length}
          </h2>
        </div>

        <div className="logs-summary-card">
          <span>Successful Events</span>
          <h2>
            {logs.filter(log => log.level === 'SUCCESS').length}
          </h2>
        </div>

      </section>

      {/* Logs Table */}
      <section className="logs-section">

        <div className="logs-section-heading">
          <h2>Recent Activity</h2>
          <p>Service-level event records</p>
        </div>

        <div className="logs-table-wrapper">

          <table className="logs-table">

            <thead>
              <tr>
                <th>Time</th>
                <th>Service</th>
                <th>Event</th>
                <th>Level</th>
              </tr>
            </thead>

            <tbody>
              {logs.map(log => (
                <tr key={log.id}>
                  <td>{log.time}</td>
                  <td>{log.service}</td>
                  <td>{log.event}</td>
                  <td>
                    <span className={`log-level ${log.level.toLowerCase()}`}>
                      {log.level}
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

export default Logs;
