import MainLayout from "../layouts/MainLayout"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts"

import { temperatureData } from "../data/analytics"

const riskData = [
  { name: "Low", value: 50 },
  { name: "Medium", value: 30 },
  { name: "High", value: 20 }
]

const COLORS = ["#00C49F", "#FFBB28", "#FF4444"]

export default function Analytics() {
  return (
    <MainLayout>

      <h1>Analytics</h1>

      <h2>Temperature Trend</h2>

      <LineChart
        width={600}
        height={300}
        data={temperatureData}
      >
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Line dataKey="value" />
      </LineChart>

      <br />
      <br />

      <h2>Risk Distribution</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={riskData}
          dataKey="value"
          outerRadius={100}
        >
          {riskData.map((entry, index) => (
            <Cell
              key={index}
              fill={COLORS[index]}
            />
          ))}
        </Pie>

        <Tooltip />
      </PieChart>

    </MainLayout>
  )
}