import React from "react";

const States = () => {
  return (
    <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white p-10">
      <h1 className="text-center md:text-4xl text-2xl font-semibold mb-10">
        Trusted by Millions, Built for You
      </h1>
      <div className="flex flex-wrap md:gap-20 gap-5 text-center justify-center ">
        <div>
          <p className="text-[12px]  font-extralight text-gray-300">
            Total Download
          </p>
          <h1 className="md:text-[60px] text-3xl font-bold">29.6M</h1>
          <p className="text-[12px] font-extralight text-gray-300">
            21% more than last month
          </p>
        </div>
        <div>
          <p className="text-[12px] font-extralight text-gray-300">
            Total Reviews
          </p>
          <h1 className="md:text-[60px] text-3xl font-bold">906K</h1>
          <p className="text-[12px] font-extralight text-gray-300">
            46% more than last month
          </p>
        </div>
        <div>
          <p className="text-[12px] font-extralight text-gray-300">
            Active Apps
          </p>
          <h1 className="md:text-[60px] text-3xl font-bold">132+</h1>
          <p className="text-[12px] font-extralight text-gray-300">
            31 more will Launch
          </p>
        </div>
      </div>
    </div>
  );
};

export default States;
