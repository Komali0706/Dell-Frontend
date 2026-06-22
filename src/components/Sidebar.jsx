import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
    <div
      style={{
        width: '220px',
        height: '100vh',
        background: '#1f2937',
        color: 'white',
        padding: '20px'
      }}
    >
      <h2>Dell AI</h2>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/devices">Devices</Link></li>
        <li><Link to="/analytics">Analytics</Link></li>
        <li><Link to="/alerts">Alerts</Link></li>
        <li><Link to="/root-cause">Root Cause</Link></li>
        <li><Link to="/maintenance">Maintenance</Link></li>
        <li><Link to="/settings">Settings</Link></li>
      </ul>
    </div>
  )
}