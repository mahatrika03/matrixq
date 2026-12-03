
function StatCard({ title, value, description }) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <h3>{title}</h3>
      </div>

      <h2 className="stat-value">{value}</h2>

      <p className="stat-description">{description}</p>
    </div>
  )
}

export default StatCard
