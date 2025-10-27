import React from "react";

const Sidebar = () => {
  const watchlist = [
    { name: "SENSEX", value: 61560.64, change: -0.6 },
    { name: "NIFTY 50", value: 18181.75, change: -0.5 },
    { name: "ASTRON", value: 26.05, change: -1.3 },
    { name: "ASIANPAINT", value: 3092.45, change: -1.4 },
    { name: "RITES", value: 396.5, change: +2.1 },
    { name: "BHEL", value: 82.3, change: +0.9 },
    { name: "RELIANCE", value: 2439.3, change: -0.5 },
  ];

  return (
    <div className="p-4">
      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search (infy bse, nifty fut, etc)"
        className="w-full p-2 mb-4 rounded-lg border text-sm focus:outline-none focus:ring focus:ring-orange-300"
      />

      {/* Watchlist */}
      <ul>
        {watchlist.map((item, index) => (
          <li key={index} className="flex justify-between text-sm py-1">
            <span>{item.name}</span>
            <span
              className={`font-semibold ${
                item.change > 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              {item.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
