import React from 'react';

const StackedHoverButton = ({ children }) => {
  return (
    <a href="#join" className="relative inline-block group focus:outline-none">
      {/* Red layer (bottom) */}
      <span
        className="absolute inset-0 transition-transform duration-300 ease-out transform translate-x-0 translate-y-0 bg-red-500 rounded-md group-hover:translate-x-2 group-hover:translate-y-2"
      ></span>
      
      {/* Yellow layer (middle) */}
      <span
        className="absolute inset-0 transition-transform duration-300 ease-out transform translate-x-0 translate-y-0 bg-yellow-400 rounded-md group-hover:translate-x-1 group-hover:translate-y-1"
      ></span>

      {/* Black layer (top) */}
      <span
        className="relative inline-block px-6 py-3 font-bold text-white bg-black border-2 border-black rounded-md"
      >
        {children}
      </span>
    </a>
  );
};

export default StackedHoverButton;