import MainLayout from "../layouts/MainLayout"

export default function RootCause() {

  return (
    <MainLayout>

      <h1>Root Cause Analysis</h1>

      {/* Risk Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
          marginBottom: "30px"
        }}
      >

        <div className="card">
          <h3>Storage Failure Risk</h3>
          <h1 style={{ color: "red" }}>
            92%
          </h1>
        </div>

        <div className="card">
          <h3>CPU Overheat Risk</h3>
          <h1 style={{ color: "orange" }}>
            67%
          </h1>
        </div>

        <div className="card">
          <h3>Fan Failure Risk</h3>
          <h1 style={{ color: "orange" }}>
            48%
          </h1>
        </div>

      </div>

      {/* Component Analysis */}

      <div className="card">

        <h2>Storage Failure Analysis</h2>

        <ul>
          <li>Reallocated Sectors : 45%</li>
          <li>Disk Temperature : 35%</li>
          <li>Read Errors : 20%</li>
        </ul>

      </div>

      <br />

      <div className="card">

        <h2>CPU Analysis</h2>

        <ul>
          <li>High Temperature : 40%</li>
          <li>Power Fluctuation : 35%</li>
          <li>Thermal Throttling : 25%</li>
        </ul>

      </div>

      <br />

      <div className="card">

        <h2>Fan Analysis</h2>

        <ul>
          <li>RPM Drop : 50%</li>
          <li>Dust Accumulation : 30%</li>
          <li>Bearing Wear : 20%</li>
        </ul>

      </div>

      <br />

      {/* Explainable AI Section */}

      <div className="card">

        <h2>AI Explanation</h2>

        <p>
          The predictive model identifies Storage
          Failure as the highest risk because of
          increasing disk temperature, growing read
          errors and a high number of reallocated
          sectors.
        </p>

        <p>
          Estimated Failure Probability:
          <strong> 92%</strong>
        </p>

        <p>
          Recommended Action:
          <strong> Replace SSD within 7 days</strong>
        </p>

      </div>

    </MainLayout>
  )
}