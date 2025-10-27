import React from "react";

const PositionsList = () => {
  const positions = [
    { name: "USDINR 23JUN FUT (NRML)", value: 80, color: "bg-orange-500" },
    { name: "11th 23MAY 18700 CE (NRML)", value: 60, color: "bg-orange-500" },
    { name: "USDINR 23MAY FUT (NRML)", value: 55, color: "bg-orange-500" },
    { name: "11th 23MAY 18750 CE (NRML)", value: 40, color: "bg-orange-500" },
    { name: "11th 23MAY 17300 PE (MIS)", value: 30, color: "bg-orange-500" },
    { name: "IDFCFIRSTB (CNC)", value: 10, color: "bg-orange-500" },
    { name: "GOLDPETAL 23MAY FUT (NRML)", value: 50, color: "bg-blue-500" },
    { name: "11th 23MAY 18650 CE (NRML)", value: 60, color: "bg-blue-500" },
  ];

  return (
    <div className="bg-white border rounded-lg p-5 shadow-sm">
      {/* Header */}
      <h3 className="text-gray-800 font-semibold mb-4 flex items-center gap-2 text-[15px]">
        <span>📄</span> Positions ({positions.length})
      </h3>

      {/* List */}
      <div className="space-y-2">
        {positions.map((pos, i) => (
          <div key={i} className="flex items-center gap-3">
            {/* Progress Bar */}
            <div className="flex-1 bg-gray-100 rounded h-2 overflow-hidden">
              <div
                className={`${pos.color} h-2 rounded`}
                style={{ width: `${pos.value}%` }}
              ></div>
            </div>

            {/* Label */}
            <span className="text-[13px] text-gray-600 truncate w-[55%]">
              {pos.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PositionsList;
