import React from "react";

const TopBar = () => {
  return (
    <div className="w-full bg-white border-b px-6 py-3 flex items-center justify-between shadow-sm fixed top-0 left-0 right-0 z-10">
      <div className="flex items-center space-x-6">
        <span className="text-orange-500 font-bold text-xl">🟧</span>
        <div className="flex items-center space-x-5 text-gray-700 font-medium">
          <a href="#" className="text-orange-500">Dashboard</a>
          <a href="#">Orders</a>
          <a href="#">Holdings</a>
          <a href="#">Positions</a>
          <a href="#">Funds</a>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <span className="text-gray-500 text-sm">DEMOUSER</span>
      </div>
    </div>
  );
};

export default TopBar;
