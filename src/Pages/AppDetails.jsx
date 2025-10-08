import React from "react";
import downloadimg from "../assets/icon-downloads.png";
import useCustomHook from "../hooks/useCustomHook";
import { useParams } from "react-router";
import ratingimg from "../assets/icon-ratings.png";
import reviewimg from "../assets/icon-review.png";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useCustomHook();
  const app = apps.find((p) => p.id === Number(id));
  console.log(app);
  // if (!app) {
  //   return <p>Loading or App not found...</p>;
  // }
  if (loading) return <p>Loading.......</p>;
  const {
    title,
    shortDesc,
    ratingAvg,
    downloads,
    companyName,
    reviews,
    image,
    size,
  } = app;

  return (
    <div className="flex flex-wrap gap-6 md:mx-28 mx-10 mt-20 ">
      <img src={image} alt="" className="w-[250px] mt-4 " />
      <div className="w-[75%]">
        <p className="mt-3 mb-1 font-semibold text-[19px]">
          {title} : {shortDesc}
        </p>
        <p className=" text-[16px]">
          <span className="text-gray-400">Developed By :</span>
          <span className="text-purple-600 font-semibold"> {companyName}</span>
        </p>
        <div className="mt-3 h-[1px] bg-gray-400 w-full"></div>

        <div className="flex gap-15 mt-5 items-center">
          <div>
            <img src={downloadimg} alt="" className="w-[25px] ml-2" />
            <p className="text-gray-700 text-[12px] my-2 ">Downloads</p>
            <p className="text-3xl font-bold">{downloads}</p>
          </div>
          <div>
            <img src={ratingimg} alt="" className="w-[25px] ml-2" />
            <p className="text-gray-700 text-[12px] my-2 ml-1">Ratings</p>
            <p className="text-3xl font-bold">{ratingAvg}</p>
          </div>
          <div>
            <img src={reviewimg} alt="" className="w-[30px] ml-2" />
            <p className="text-gray-700 text-[12px] my-2 ml-1">Reviews</p>
            <p className="text-3xl font-bold">{reviews}</p>
          </div>
        </div>
        <button className="btn mt-5 bg-[#00D390] text-white">
          Install Now <span>({size})</span>
        </button>
      </div>
      <div className="mt-5 h-[1px] bg-gray-400 w-full"></div>
    </div>
  );
};

export default AppDetails;
