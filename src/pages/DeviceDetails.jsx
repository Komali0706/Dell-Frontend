import { useParams } from "react-router-dom"
import MainLayout from "../layouts/MainLayout"
import { devices } from "../data/devices"

export default function DeviceDetails() {

  const { id } = useParams()

  const device = devices.find(
    d => d.id === Number(id)
  )

  if (!device) {
    return (
      <MainLayout>
        <h2>Device Not Found</h2>
      </MainLayout>
    )
  }

  return (
    <MainLayout>

      <h1>{device.name}</h1>

      {/* Device Summary */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginBottom: "30px"
        }}
      >

        <div className="card">
          <h3>Health Score</h3>
          <h1>{device.health}%</h1>
        </div>

        <div className="card">
          <h3>Status</h3>
          <h1
            style={{
              color:
                device.status === "Healthy"
                  ? "green"
                  : device.status === "Warning"
                  ? "orange"
                  : "red"
            }}
          >
            {device.status}
          </h1>
        </div>

        <div className="card">
          <h3>Failure Probability</h3>
          <h1>{device.failureProbability}%</h1>
        </div>

        <div className="card">
          <h3>Timeline</h3>
          <h1>{device.timeline}</h1>
        </div>

      </div>

      {/* Device Information */}

      <div className="card">

        <h2>Device Information</h2>

        <p>
          This device is continuously monitored
          for hardware health, temperature,
          storage condition, and system errors.
        </p>

      </div>

      <br />

      {/* Root Cause Analysis */}

      <div className="card">

        <h2>Root Cause Analysis</h2>

        <ul>
          <li>Disk Errors : 45%</li>
          <li>Temperature Issues : 30%</li>
          <li>Read/Write Failures : 15%</li>
          <li>Other Factors : 10%</li>
        </ul>

      </div>

      <br />

      {/* AI Recommendation */}

      <div className="card">

        <h2>AI Recommendation</h2>

        {device.failureProbability > 70 ? (
          <p>
            Immediate maintenance is recommended.
            Device is at high risk of failure.
          </p>
        ) : (
          <p>
            Device is stable. Continue monitoring.
          </p>
        )}

      </div>

    </MainLayout>
  )
}