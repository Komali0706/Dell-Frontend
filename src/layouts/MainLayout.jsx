import { NavLink } from "react-router-dom"

export default function MainLayout({ children }) {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">Dell AI</div>

        <div className="nav-links">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/devices">Devices</NavLink>
          <NavLink to="/analytics">Analytics</NavLink>
          <NavLink to="/alerts">Alerts</NavLink>
          <NavLink to="/root-cause">Root Cause</NavLink>
          <NavLink to="/maintenance">Maintenance</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </div>
      </nav>

      <main className="content">
        {children}
      </main>
    </div>
  )
}