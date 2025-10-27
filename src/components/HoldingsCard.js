import React from "react";

const HoldingsCard = () => {
  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-700 font-semibold">Holdings (17)</h3>
          <div className="flex items-baseline gap-3 mt-2">
            <div className="text-3xl font-bold text-green-600">2.24k</div>
            <div className="text-sm text-green-500">+16.90%</div>
          </div>
          <div className="text-sm text-gray-500 mt-2">P&amp;L</div>
        </div>

        <div className="text-right text-sm text-gray-600">
          <div>Current value</div>
          <div className="font-semibold">15.46k</div>
          <div className="mt-2">Investment</div>
          <div className="font-semibold">13.23k</div>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-4 w-full rounded overflow-hidden bg-gray-100">
          <div className="h-4 bg-blue-600 w-[30%] inline-block"></div>
          <div className="h-4 bg-cyan-400 w-[20%] inline-block"></div>
          <div className="h-4 bg-blue-700 w-[10%] inline-block"></div>
          <div className="h-4 bg-purple-600 w-[12%] inline-block"></div>
          <div className="h-4 bg-green-500 w-[16%] inline-block"></div>
          <div className="h-4 bg-yellow-400 w-[7%] inline-block"></div>
          <div className="h-4 bg-orange-400 w-[3%] inline-block"></div>
          <div className="h-4 bg-red-500 w-[2%] inline-block"></div>
        </div>

        <div className="mt-3 text-sm flex items-center gap-3">
          <div className="text-lg font-semibold">₹15,463.77</div>
          <div className="ml-auto flex items-center gap-3 text-sm text-gray-600">
            <label className="flex items-center gap-2"><input type="radio" name="valtype" defaultChecked/> Current value</label>
            <label className="flex items-center gap-2"><input type="radio" name="valtype"/> Investment value</label>
            <label className="flex items-center gap-2"><input type="radio" name="valtype"/> P&amp;L</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoldingsCard;
