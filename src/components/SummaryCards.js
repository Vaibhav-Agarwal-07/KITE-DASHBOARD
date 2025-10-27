import React from "react";

const SummaryCards = () => {
  return (
    <div className="grid grid-cols-2 gap-6 mt-4">
      <div className="bg-white border rounded-lg p-5 shadow-sm">
        <h4 className="text-gray-700 font-medium mb-1">Equity</h4>
        <p className="text-gray-500 text-sm">Margin available</p>
        <h2 className="text-xl font-semibold mt-2">1L</h2>
        <p className="text-gray-400 text-sm mt-1">Opening balance 1L</p>
      </div>

      <div className="bg-white border rounded-lg p-5 shadow-sm">
        <h4 className="text-gray-700 font-medium mb-1">Commodity</h4>
        <p className="text-gray-500 text-sm">Margin available</p>
        <h2 className="text-xl font-semibold mt-2">50k</h2>
        <p className="text-gray-400 text-sm mt-1">Opening balance 50k</p>
      </div>
    </div>
  );
};

export default SummaryCards;
