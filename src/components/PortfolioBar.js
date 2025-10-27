import React, { useState } from "react";

const PortfolioBar = () => {
  const [selected, setSelected] = useState("current");

  const segments = [
    "bg-[#2196F3] w-[10%]",
    "bg-[#00BCD4] w-[15%]",
    "bg-[#3F51B5] w-[10%]",
    "bg-[#9C27B0] w-[15%]",
    "bg-[#4CAF50] w-[20%]",
    "bg-[#FFEB3B] w-[10%]",
    "bg-[#FF9800] w-[10%]",
    "bg-[#F44336] w-[10%]",
  ];

  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm">
      {/* Top Row */}
      <div className="flex justify-between items-center mb-4">
        <div className="text-[22px] font-semibold text-gray-800">₹15,463.77</div>

        {/* Radio Buttons */}
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <label
            className={`cursor-pointer ${
              selected === "current" ? "text-blue-600 font-medium" : ""
            }`}
          >
            <input
              type="radio"
              name="valueType"
              checked={selected === "current"}
              onChange={() => setSelected("current")}
              className="hidden"
            />
            <span>○ Current value</span>
          </label>

          <label
            className={`cursor-pointer ${
              selected === "investment" ? "text-blue-600 font-medium" : ""
            }`}
          >
            <input
              type="radio"
              name="valueType"
              checked={selected === "investment"}
              onChange={() => setSelected("investment")}
              className="hidden"
            />
            <span>○ Investment value</span>
          </label>

          <label
            className={`cursor-pointer ${
              selected === "pnl" ? "text-blue-600 font-medium" : ""
            }`}
          >
            <input
              type="radio"
              name="valueType"
              checked={selected === "pnl"}
              onChange={() => setSelected("pnl")}
              className="hidden"
            />
            <span>○ P&amp;L</span>
          </label>
        </div>
      </div>

      {/* Colored Investment Bar */}
      <div className="flex h-6 rounded overflow-hidden">
        {segments.map((color, i) => (
          <div key={i} className={`${color}`}></div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioBar;
