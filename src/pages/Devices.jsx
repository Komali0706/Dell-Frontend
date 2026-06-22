import MainLayout from "../layouts/MainLayout"
import { devices } from "../data/devices"
import { Link } from "react-router-dom"
import { useState } from "react"

export default function Devices() {

  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("All")

  const filteredDevices = devices.filter(device => {

    const matchesSearch =
      device.name.toLowerCase()
      .includes(search.toLowerCase())

    const matchesStatus =
      status === "All"
        ? true
        : device.status === status

    return matchesSearch && matchesStatus
  })

  return (
    <MainLayout>

      <h1>Device Monitoring</h1>

      {/* Summary Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginBottom: "20px"
        }}
      >
        <div className="card">
          <h3>Total Devices</h3>
          <h1>{devices.length}</h1>
        </div>

        <div className="card">
          <h3>CPU Status</h3>
          <h1>Healthy</h1>
        </div>

        <div className="card">
          <h3>Fan Status</h3>
          <h1>Normal</h1>
        </div>

        <div className="card">
          <h3>Storage Status</h3>
          <h1>Warning</h1>
        </div>
      </div>

      {/* Search + Filter */}

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px"
        }}
      >

        <input
          type="text"
          placeholder="Search Device..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option>All</option>
          <option>Healthy</option>
          <option>Warning</option>
          <option>Critical</option>
        </select>

      </div>

      {/* Device Table */}

      <table
        border="1"
        width="100%"
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Health</th>
            <th>Status</th>
            <th>View</th>
          </tr>
        </thead>

        <tbody>

          {filteredDevices.map(device => (

            <tr key={device.id}>
              <td>{device.name}</td>
              <td>{device.health}%</td>
              <td>{device.status}</td>

              <td>
                <Link
                  to={`/device/${device.id}`}
                >
                  Details
                </Link>
              </td>
            </tr>

          ))}

        </tbody>

      </table>

    </MainLayout>
  )
}