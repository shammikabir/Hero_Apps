import React from "react";
import { Link } from "react-router";
import { RiDownload2Fill } from "react-icons/ri";
import { FaStar } from "react-icons/fa";
import AppDetails from "../Pages/AppDetails";

const Card = ({ apps }) => {
  const { title, shortDesc, ratingAvg, downloads, image, id } = apps;

  return (
    <div>
      <Link
        to={`/AppDetails/${id}`}
        className="card lg:w-[300px] w-full shadow border border-gray-200 bg-white"
      >
        <div className="p-5">
          <img src={image} alt="" className="w-full h-[200px]" />
          <p className="mt-3 mb-4 font-semibold text-[14px]">
            {title} : {shortDesc}
          </p>
          <div className="flex justify-between items-center">
            <p className="border flex items-center gap-2 border-gray-200 bg-blue-50 px-3 text-blue-600">
              <RiDownload2Fill /> {downloads}
            </p>
            <p className="text-[15px] flex justify-center items-center gap-1 text-orange-500 bg-orange-50 px-2">
              {" "}
              <FaStar /> {ratingAvg}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Card;
