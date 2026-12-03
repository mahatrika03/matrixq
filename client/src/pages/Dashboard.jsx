
import StatCard from '../components/StatCard'

function Dashboard() {

  const metrics = [
    { title: "Total Projects", value: 12, description: "Active projects" },
    { title: "Test Cases", value: 248, description: "Total test cases" },
    { title: "Pass Rate", value: "86%", description: "Overall execution pass rate" },
    { title: "Open Bugs", value: 18, description: "Bugs requiring attention" },
    { title: "Automation Runs", value: 156, description: "Total automated executions" }
  ]

  return (
    <main className="dashboard">
      <h1>Welcome to MatrixQ</h1>
      <p>Build. Test. Release. Monitor.</p>

      <div className="stats-grid">
        {metrics.map((metric, index) => (
          <StatCard
            key={index}
            title={metric.title}
            value={metric.value}
            description={metric.description}
          />
        ))}
      </div>
    </main>
  )
}

export default Dashboard
