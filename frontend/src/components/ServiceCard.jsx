import './ServiceCard.css';
function ServiceCard({ name, description, status, port }) {
  return (
    <div className="service-card">

      <div className="service-card-header">
        <h3>{name}</h3>

        <span className={`service-status ${status.toLowerCase()}`}>
          {status}
        </span>
      </div>

      <p className="service-description">
        {description}
      </p>

      <div className="service-card-footer">
        <span>Service Port</span>
        <span>{port}</span>
      </div>

    </div>
  );
}

export default ServiceCard;
