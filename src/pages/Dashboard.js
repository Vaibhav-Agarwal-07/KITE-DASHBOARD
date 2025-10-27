import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";

const marketData = [
  { name: "Jul 22", value: 50 },
  { name: "Oct 22", value: 90 },
  { name: "Jan 23", value: 130 },
  { name: "Apr 23", value: 180 },
  { name: "Jul 23", value: 210 },
];

const positionDataOrange = [
  { name: "USDINR 23JUN FUT", value: 120 },
  { name: "11th 23MAY 18700 CE", value: 95 },
  { name: "USDINR 23MAY FUT", value: 80 },
];
const positionDataBlue = [
  { name: "GOLDPETAL 23MAY FUT", value: 100 },
  { name: "11th 23MAY 18650 CE", value: 130 },
];

const Dashboard = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white">
      {/* Sidebar / Topbar (Responsive) */}
      <div className="w-full md:w-[250px] border-b md:border-r p-3 flex md:flex-col items-center md:items-start justify-between md:justify-start bg-white sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 w-5 h-5 rounded-sm"></div>
          <span className="font-semibold text-lg">Kite</span>
        </div>

        <div className="hidden md:block mt-4 space-y-2 text-sm w-full">
          <div className="flex justify-between">
            <span>SENSEX</span> <span className="text-red-500">61560.64</span>
          </div>
          <div className="flex justify-between">
            <span>NIFTY 50</span> <span className="text-red-500">18181.75</span>
          </div>
          <div className="flex justify-between">
            <span>RELIANCE</span> <span className="text-red-500">2439.3</span>
          </div>
          <div className="flex justify-between">
            <span>RITES</span> <span className="text-green-500">396.5</span>
          </div>
        </div>

        {/* Mobile market summary */}
        <div className="flex md:hidden gap-4 text-xs font-medium text-gray-700">
          <span className="text-red-500">NIFTY 18181</span>
          <span className="text-green-500">RITES 396.5</span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navigation tabs */}
        <div className="flex justify-between items-center px-4 py-3 border-b text-sm flex-wrap">
          <div className="flex gap-4 overflow-x-auto font-medium text-gray-700 w-full md:w-auto">
            <span className="text-orange-500 border-b-2 border-orange-500 pb-1 cursor-pointer">
              Dashboard
            </span>
            <span className="cursor-pointer">Orders</span>
            <span className="cursor-pointer">Holdings</span>
            <span className="cursor-pointer">Positions</span>
            <span className="cursor-pointer">Funds</span>
          </div>
          <span className="font-semibold hidden md:block">DEMOUSER</span>
        </div>

        {/* Content */}
        <div className="p-4 space-y-5">
          {/* Equity & Commodity */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-2">
            <div className="border rounded-lg p-3">
              <p className="font-semibold">Equity</p>
              <p className="text-sm text-gray-500">Margin available</p>
              <h1 className="text-xl font-bold mt-2">₹1,00,000</h1>
            </div>

            <div className="border rounded-lg p-3">
              <p className="font-semibold">Commodity</p>
              <p className="text-sm text-gray-500">Margin available</p>
              <h1 className="text-xl font-bold mt-2">₹50,000</h1>
            </div>
          </div>

          {/* Holdings */}
          <div className="border rounded-lg p-3">
            <div className="flex justify-between mb-2">
              <p className="font-semibold">Holdings (17)</p>
              <p className="text-sm text-gray-500">Value ₹13,230</p>
            </div>
            <h1 className="text-green-600 text-2xl font-bold">₹15,463.77</h1>
            <p className="text-green-500 text-sm">+16.90%</p>
            <div className="h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
              <div className="w-[70%] h-full bg-blue-500"></div>
            </div>
          </div>

          {/* Market + Positions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Market overview */}
            <div className="border rounded-lg p-3">
              <p className="font-semibold mb-3">📈 Market Overview</p>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={marketData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#007bff"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Positions */}
            <div className="border rounded-lg p-3">
              <p className="font-semibold mb-3">📄 Positions (5)</p>

              <ResponsiveContainer width="100%" height={180}>
                <BarChart layout="vertical" data={positionDataOrange}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis
                    dataKey="name"
                    type="category"
                    tick={{ fontSize: 10 }}
                    width={100}
                  />
                  <Tooltip />
                  <Bar dataKey="value" fill="#ff7043" />
                </BarChart>
              </ResponsiveContainer>

              <ResponsiveContainer width="100%" height={100}>
                <BarChart layout="vertical" data={positionDataBlue}>
                  <XAxis type="number" />
                  <YAxis
                    dataKey="name"
                    type="category"
                    tick={{ fontSize: 10 }}
                    width={100}
                  />
                  <Tooltip />
                  <Bar dataKey="value" fill="#007bff" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
