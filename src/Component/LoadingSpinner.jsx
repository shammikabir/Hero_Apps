import React from "react";
import { Circles } from "react-loader-spinner";

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen gap-4">
      {/* Spinner */}
      <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>

      {/* Animated Loading Text */}
      <p className="text-xl font-semibold text-blue-500 animate-pulse">
        Loading...
      </p>
    </div>
  );
};

export default LoadingSpinner;
