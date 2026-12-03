
import './App.css'
import Sidebar from './layout/Sidebar'
import Header from './layout/Header'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Header />
        <Dashboard />
      </div>
    </div>
  )
}

export default App
