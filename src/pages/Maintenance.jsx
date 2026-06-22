import MainLayout from "../layouts/MainLayout"

export default function Maintenance() {

  const recommendations = [
    {
      id: 1,
      device: "Server-01",
      action: "Replace SSD",
      priority: "High",
      window: "7 Days"
    },
    {
      id: 2,
      device: "Server-02",
      action: "Clean Cooling Fan",
      priority: "Medium",
      window: "30 Days"
    },
    {
      id: 3,
      device: "Server-03",
      action: "Check CPU Cooling",
      priority: "High",
      window: "14 Days"
    }
  ]

  return (
    <MainLayout>

      <h1>Maintenance Center</h1>

      {/* Summary Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
          marginBottom: "30px"
        }}
      >

        <div className="card">
          <h3>Pending Tasks</h3>
          <h1>3</h1>
        </div>

        <div className="card">
          <h3>High Priority</h3>
          <h1 style={{ color: "red" }}>
            2
          </h1>
        </div>

        <div className="card">
          <h3>Scheduled</h3>
          <h1>1</h1>
        </div>

      </div>

      {/* Maintenance Recommendations */}

      <div className="card">

        <h2>Maintenance Recommendations</h2>

        <table
          border="1"
          width="100%"
        >
          <thead>
            <tr>
              <th>Device</th>
              <th>Recommendation</th>
              <th>Priority</th>
              <th>Failure Window</th>
            </tr>
          </thead>

          <tbody>

            {recommendations.map(item => (

              <tr key={item.id}>

                <td>{item.device}</td>

                <td>{item.action}</td>

                <td>
                  <span
                    style={{
                      color:
                        item.priority === "High"
                          ? "red"
                          : "orange",
                      fontWeight: "bold"
                    }}
                  >
                    {item.priority}
                  </span>
                </td>

                <td>{item.window}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <br />

      {/* Maintenance Schedule */}

      <div className="card">

        <h2>Upcoming Schedule</h2>

        <ul>
          <li>24 June - Replace SSD (Server-01)</li>
          <li>28 June - CPU Cooling Inspection</li>
          <li>15 July - Fan Cleaning</li>
        </ul>

      </div>

      <br />

      {/* AI Recommendation */}

      <div className="card">

        <h2>AI Recommendation</h2>

        <p>
          Based on predictive analysis,
          Server-01 has a very high risk of
          storage failure. Immediate SSD
          replacement is recommended.
        </p>

        <p>
          Estimated hardware downtime can be
          reduced by 70% through proactive
          maintenance.
        </p>

      </div>

    </MainLayout>
  )
}