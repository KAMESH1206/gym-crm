"use client";
import {
  LineChart, Line, XAxis, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { month: "Jan", Gold: 600, Silver: 400, Platinum: 200 },
  { month: "Feb", Gold: 500, Silver: 450, Platinum: 300 },
  { month: "Mar", Gold: 700, Silver: 500, Platinum: 350 },
  { month: "Apr", Gold: 650, Silver: 550, Platinum: 400 },
  { month: "May", Gold: 800, Silver: 600, Platinum: 500 },
  { month: "Jun", Gold: 900, Silver: 700, Platinum: 600 },
];

export default function LineChartBox() {
  return (
    <div className="bg-white p-6 rounded-3xl text-gray-900 border border-gray-100/50 shadow-sm h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-bold text-lg text-gray-800">Membership Status Report</h3>
          <p className="text-xs text-gray-400">Monthly Growth</p>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Gold</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-400"></span> Silver</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Platinum</span>
        </div>
      </div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="month"
              stroke="#e5e7eb"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              dy={10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f2937",
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                color: "#f3f4f6"
              }}
              itemStyle={{ color: "#f3f4f6", fontSize: '12px' }}
              labelStyle={{ color: "#9ca3af", marginBottom: '5px', fontSize: '10px', textTransform: 'uppercase' }}
              cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }}
            />
            <Line type="monotone" dataKey="Gold" stroke="#f97316" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="Silver" stroke="#f472b6" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="Platinum" stroke="#22c55e" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
