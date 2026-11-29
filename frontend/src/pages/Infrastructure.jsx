import ServiceCard from '../components/ServiceCard';
import './Infrastructure.css';

function Infrastructure() {
  return (
    <div className="infrastructure">

      {/* Page Heading */}
      <div className="infrastructure-heading">
        <h1>Infrastructure Overview</h1>
        <p>Monitor the containerized architecture of NEXUS.</p>
      </div>

      {/* Infrastructure Summary */}
      <section className="infra-summary">

        <div className="infra-summary-card">
          <span>Container Runtime</span>
          <h2>Docker</h2>
          <p>Containerized environment</p>
        </div>

        <div className="infra-summary-card">
          <span>Total Containers</span>
          <h2>04</h2>
          <p>Configured containers</p>
        </div>

        <div className="infra-summary-card">
          <span>Network Architecture</span>
          <h2>Microservices</h2>
          <p>Independent services</p>
        </div>

      </section>

      {/* Container Details */}
      <section className="infra-services">

        <div className="infra-section-heading">
          <h2>Container Details</h2>
          <p>Overview of NEXUS service containers</p>
        </div>

        <div className="infra-service-grid">

          <ServiceCard
            name="API Gateway"
            description="Routes incoming client requests"
            status="Running"
            port="8000"
          />

          <ServiceCard
            name="User Service"
            description="Handles user management"
            status="Running"
            port="8002"
          />

          <ServiceCard
            name="Order Service"
            description="Handles order processing"
            status="Running"
            port="8003"
          />

          <ServiceCard
            name="Notification Service"
            description="Generates order notifications"
            status="Running"
            port="8004"
          />

        </div>

      </section>

      {/* Port Configuration */}
      <section className="port-section">

        <div className="infra-section-heading">
          <h2>Port Configuration</h2>
          <p>Host ports mapped to container ports</p>
        </div>

        <div className="port-table-wrapper">
          <table className="port-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Host Port</th>
                <th>Container Port</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>API Gateway</td>
                <td>8000</td>
                <td>8000</td>
              </tr>

              <tr>
                <td>User Service</td>
                <td>8002</td>
                <td>8001</td>
              </tr>

              <tr>
                <td>Order Service</td>
                <td>8003</td>
                <td>8001</td>
              </tr>

              <tr>
                <td>Notification Service</td>
                <td>8004</td>
                <td>8001</td>
              </tr>
            </tbody>
          </table>
        </div>

      </section>

    </div>
  );
}

export default Infrastructure;
