import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { getCategoryCounts, getDifficultyCounts } from "../../utils";

const COLORS = [
  "#4E79A7",
  "#F28E2B",
  "#E15759",
  "#76B7B2",
  "#59A14F",
  "#EDC948",
  "#B07AA1",
  "#FF9DA7",
  "#9C755F",
  "#BAB0AC",
];

export default function ChartPanel({ questions }) {
  const catData = getCategoryCounts(questions);
  const diffData = getDifficultyCounts(questions);

  return (
    <div className="charts">
      <div className="chart-card">
        <h3>Questions by Category</h3>
        <div style={{ width: "100%", height: "300" }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={catData}
                dataKey="count"
                nameKey="name"
                outerRadius={90}
                label
              />
              {catData.map((entry, idx) => (
                
                <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
              ))}
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-card">
        <h3>Questions by Difficulty</h3>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart
              data={diffData}
              margin={{ top: 20, right: 20, left: -20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Count">
                {diffData.map((entry, idx) => (
                  <Cell key={`cell-d-${idx}`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
