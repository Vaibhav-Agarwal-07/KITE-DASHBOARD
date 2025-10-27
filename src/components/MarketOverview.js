import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Aug", value: 70 },
  { name: "Sep", value: 90 },
  { name: "Oct", value: 100 },
  { name: "Nov", value: 85 },
  { name: "Dec", value: 110 },
  { name: "Jan", value: 120 },
  { name: "Feb", value: 130 },
  { name: "Mar", value: 140 },
];

const MarketOverview = () => {
  return (
    <div className="bg-white border rounded-lg p-5 mt-6 shadow-sm">
      <h4 className="text-gray-700 font-medium mb-2">📈 Market overview</h4>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketOverview;
