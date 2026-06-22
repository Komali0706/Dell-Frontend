import MainLayout from "../layouts/MainLayout"
import { alerts } from "../data/alerts"
import { useState } from "react"

export default function Alerts() {

  const [search, setSearch] = useState("")
  const [severity, setSeverity] = useState("All")

  const criticalCount = alerts.filter(
    alert => alert.severity === "Critical"
  ).length

  const warningCount = alerts.filter(
    alert => alert.severity === "Warning"
  ).length

  const filteredAlerts = alerts.filter(alert => {

    const matchesSearch =
      alert.message.toLowerCase()
        .includes(search.toLowerCase())

    const matchesSeverity =
      severity === "All"
        ? true
        : alert.severity === severity

    return matchesSearch && matchesSeverity
  })

  return (
    <MainLayout>

      <h1 className="page-title">
        Alert Management
      </h1>

      {/* Summary Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
          marginBottom: "25px"
        }}
      >

        <div className="card">
          <h3>Total Alerts</h3>
          <h1>{alerts.length}</h1>
        </div>

        <div className="card">
          <h3>Critical Alerts</h3>
          <h1 style={{ color: "red" }}>
            {criticalCount}
          </h1>
        </div>

        <div className="card">
          <h3>Warning Alerts</h3>
          <h1 style={{ color: "orange" }}>
            {warningCount}
          </h1>
        </div>

      </div>

      {/* Search and Filter Box */}

      <div
        className="card"
        style={{ marginBottom: "25px" }}
      >

        <h3 style={{ marginBottom: "15px" }}>
          Search & Filter
        </h3>

        <div
          style={{
            display: "flex",
            gap: "15px"
          }}
        >

          <input
            type="text"
            placeholder="Search Alert..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={{
              flex: 1,
              padding: "10px"
            }}
          />

          <select
            value={severity}
            onChange={(e) =>
              setSeverity(e.target.value)
            }
            style={{
              padding: "10px"
            }}
          >
            <option>All</option>
            <option>Critical</option>
            <option>Warning</option>
          </select>

        </div>

      </div>

      {/* Alert Cards */}

      <div
        className="card"
        style={{ marginBottom: "25px" }}
      >

        <h2 style={{ marginBottom: "15px" }}>
          Active Alerts
        </h2>

        {filteredAlerts.map(alert => (

          <div
            key={alert.id}
            className="card"
            style={{
              marginBottom: "15px",
              background:
                alert.severity === "Critical"
                  ? "#ffe5e5"
                  : "#fff4e5"
            }}
          >

            <h3>
              {alert.severity}
            </h3>

            <p>
              {alert.message}
            </p>

          </div>

        ))}

      </div>

      {/* Alert History */}

      <div className="card">

        <h2 style={{ marginBottom: "20px" }}>
          Alert History
        </h2>

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Severity</th>
              <th>Message</th>
            </tr>

          </thead>

          <tbody>

            {filteredAlerts.map(alert => (

              <tr key={alert.id}>
                <td>{alert.id}</td>
                <td>{alert.severity}</td>
                <td>{alert.message}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </MainLayout>
  )
}