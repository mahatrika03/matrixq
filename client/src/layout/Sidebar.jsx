
const navigationItems = [
  "Dashboard",
  "Projects",
  "Requirements",
  "Test Management",
  "Defects",
  "Releases",
  "Analytics"
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>MatrixQ</h2>
        <p>Engineering Quality Platform</p>
      </div>

      <nav className="sidebar-nav">
        <p className="nav-heading">WORKSPACE</p>

        <ul>
          {navigationItems.map((item) => (
            <li
              key={item}
              className={item === "Dashboard" ? "active" : ""}
            >
              {item}
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <p>Build. Test. Release. Monitor.</p>
      </div>
    </aside>
  )
}

export default Sidebar
