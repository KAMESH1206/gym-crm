"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "08:00 - 10:00", value: 90, color: "#f97316" }, // orange
  { name: "10:00 - 14:00", value: 65, color: "#22c55e" }, // green
  { name: "14:00 - 18:00", value: 30, color: "#3b82f6" }, // blue
  { name: "18:00 - 22:00", value: 15, color: "#ef4444" }, // red (small)
];

export default function PieChartBox() {
  return (
    <div className="bg-white rounded-3xl p-6 text-gray-900 border border-gray-100/50 shadow-sm h-full flex flex-col items-center justify-center">
      <div className="w-full flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-gray-800">Member Activity</h3>
      </div>

      <div className="h-40 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={50}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
              cornerRadius={5}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: "#1f2937", borderRadius: "8px", border: "none", color: "#fff" }}
              itemStyle={{ color: "#fff" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* LEGEND - Two Columns */}
      <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] w-full px-2">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
            <span className="text-gray-500 font-medium whitespace-nowrap">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
