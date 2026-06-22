import MainLayout from "../layouts/MainLayout"
import { devices } from "../data/devices"
import { alerts } from "../data/alerts"

export default function Dashboard() {

  const healthy = devices.filter(
    d => d.status === "Healthy"
  ).length

  const warning = devices.filter(
    d => d.status === "Warning"
  ).length

  const critical = devices.filter(
    d => d.status === "Critical"
  ).length

  return (
    <MainLayout>

      <h1 className="page-title">
        Hardware Health Monitoring Dashboard
      </h1>

      {/* Summary Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6,1fr)",
          gap: "20px",
          marginTop: "20px",
          marginBottom: "25px"
        }}
      >

        <div className="card">
          <h3>Total Devices</h3>
          <h1>{devices.length}</h1>
        </div>

        <div className="card">
          <h3>Healthy</h3>
          <h1 style={{ color: "green" }}>
            {healthy}
          </h1>
        </div>

        <div className="card">
          <h3>Warning</h3>
          <h1 style={{ color: "orange" }}>
            {warning}
          </h1>
        </div>

        <div className="card">
          <h3>Critical</h3>
          <h1 style={{ color: "red" }}>
            {critical}
          </h1>
        </div>

        <div className="card">
          <h3>Failure Prediction</h3>
          <h1>3</h1>
          <p>Devices likely to fail</p>
        </div>

        <div className="card">
          <h3>Active Alerts</h3>
          <h1>{alerts.length}</h1>
        </div>

      </div>

      {/* Main Dashboard Area */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px"
        }}
      >

        {/* System Overview */}

        <div className="card">

          <h2>System Overview</h2>

          <p>
            AI-powered monitoring system that tracks
            hardware health, predicts failures and
            supports proactive maintenance.
          </p>

          <table>
            <tbody>

              <tr>
                <td>Total Devices</td>
                <td>{devices.length}</td>
              </tr>

              <tr>
                <td>Healthy</td>
                <td>{healthy}</td>
              </tr>

              <tr>
                <td>Warning</td>
                <td>{warning}</td>
              </tr>

              <tr>
                <td>Critical</td>
                <td>{critical}</td>
              </tr>

            </tbody>
          </table>

        </div>

        {/* Recent Alerts */}

        <div className="card">

          <h2>Recent Alerts</h2>

          {alerts.slice(0, 5).map(alert => (

            <div
              key={alert.id}
              style={{
                padding: "12px",
                marginBottom: "12px",
                borderRadius: "8px",
                background:
                  alert.severity === "Critical"
                    ? "#ffe5e5"
                    : "#fff4e5"
              }}
            >

              <strong>
                {alert.severity}
              </strong>

              <p>
                {alert.message}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* Device Status Section */}

      <div
        className="card"
        style={{ marginTop: "25px" }}
      >

        <h2>Device Health Status</h2>

        <table>

          <thead>

            <tr>
              <th>Device</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {devices.slice(0, 5).map(device => (

              <tr key={device.id}>
                <td>{device.name}</td>
                <td>{device.status}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </MainLayout>
  )
}