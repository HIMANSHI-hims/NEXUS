import './StatCard.css';
function StatCard({ title, value, description }) {
  return (
    <div className="stat-card">

      <div className="stat-card-content">
        <p className="stat-title">{title}</p>

        <h2 className="stat-value">{value}</h2>

        <p className="stat-description">
          {description}
        </p>
      </div>

    </div>
  );
}

export default StatCard;
