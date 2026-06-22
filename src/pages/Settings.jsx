export default function Settings() {
  return (
    <div>
      <h1 className="page-title">Settings</h1>

      <div className="dashboard-grid">

        <div className="card">
          <h3>Theme</h3>
          <p>Choose dashboard appearance.</p>

          <select className="setting-input">
            <option>Light Mode</option>
            <option>Dark Mode</option>
          </select>
        </div>

        <div className="card">
          <h3>Notifications</h3>
          <p>Enable or disable alerts.</p>

          <label>
            <input type="checkbox" defaultChecked />
            Enable Email Alerts
          </label>

          <br /><br />

          <label>
            <input type="checkbox" defaultChecked />
            Enable System Notifications
          </label>
        </div>

        <div className="card">
          <h3>Refresh Interval</h3>
          <p>Update dashboard data automatically.</p>

          <select className="setting-input">
            <option>5 Seconds</option>
            <option>10 Seconds</option>
            <option>30 Seconds</option>
            <option>60 Seconds</option>
          </select>
        </div>

        <div className="card">
          <h3>System Information</h3>

          <p><b>Platform:</b> Dell AI Monitoring</p>
          <p><b>Version:</b> 1.0.0</p>
          <p><b>Status:</b> Active</p>
        </div>

      </div>

      <div className="section-box">
        <h2>Account Settings</h2>

        <br />

        <input
          type="text"
          placeholder="Admin Name"
          className="setting-input"
        />

        <br /><br />

        <input
          type="email"
          placeholder="admin@company.com"
          className="setting-input"
        />

        <br /><br />

        <button className="btn">
          Save Changes
        </button>
      </div>
    </div>
  )
}