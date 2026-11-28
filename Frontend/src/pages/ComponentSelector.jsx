
import React from "react";

const components = [
  "CPU",
  "CPU Cooler",
  "Motherboard",
  "Memory",
  "Storage",
  "Video Card",
  "Case",
  "Power Supply",
  "Monitor",
  "Accessories",
];

const ComponentSelector = () => {
  return (
    <div className="w-full flex flex-col ">

      {/* Desktop Header */}
      <div className="hidden md:grid grid-cols-4 w-full bg-gray-900 text-white border-b border-gray-200 font-semibold">
        <p className="p-3">Components</p>
        <p className="p-3">Select Your Components</p>
        <p className="p-3">Availability</p>
        <p className="p-3">Price</p>
      </div>

      {/* Component Rows */}
      {components.map((component) => (
        <div
          key={component}
          className="grid grid-cols-2 md:grid-cols-4
          items-center w-full border-b border-gray-200"
        >
          <p className="p-3 font-medium">
            {component}
          </p>

          <div className="p-2 min-w-0">
            <button
              className="bg-[#16B8A6] text-white text-left
              w-full px-3 py-2 rounded text-sm
              active:scale-95 cursor-pointer"
            >
              + Choose a {component}
            </button>
          </div>

          <div className="flex justify-between items-center
          px-3 pb-2 md:p-3 md:block">
            <span className="md:hidden text-gray-500 text-sm">
              Availability:
            </span>
            <p>Available</p>
          </div>

          <div className="flex justify-between items-center
          px-3 pb-2 md:p-3 md:block">
            <span className="md:hidden text-gray-500 text-sm">
              Price:
            </span>
            <p>$11.99</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ComponentSelector;
