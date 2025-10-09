import React, { useState } from "react";
import downloadimg from "../assets/icon-downloads.png";
import useCustomHook from "../hooks/useCustomHook";
import { useParams } from "react-router";
import ratingimg from "../assets/icon-ratings.png";
import reviewimg from "../assets/icon-review.png";
import RatingsChart from "../Component/RatingsChart";
import LoadingSpinner from "../Component/loadingSpinner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import ErrorAppPage from "./ErrorAppPage";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useCustomHook();
  const [isDisabled, setDisable] = useState(false);
  const MySwal = withReactContent(Swal);

  //  loading
  if (loading) return <LoadingSpinner></LoadingSpinner>;

  if (!apps || apps.length === 0) return <ErrorAppPage></ErrorAppPage>;
  const app = apps.find((p) => p.id === Number(id));

  if (!app) {
    return <ErrorAppPage></ErrorAppPage>;
  }

  // if (!app) {
  //   return <p>Loading or App not found...</p>;
  // }
  // button disable functionality

  if (!apps || apps.length === 0) return <p>No apps found</p>;
  const {
    title,
    shortDesc,
    ratingAvg,
    downloads,
    companyName,
    reviews,
    image,
    size,
    description,
  } = app;

  //  installed app functionality and add localstorage........................
  const handleInstalledApp = () => {
    const existingList = JSON.parse(localStorage.getItem("Installed"));
    let updatedList = [];
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === app.id);
      if (isDuplicate) {
        MySwal.fire({
          icon: "error",
          title: "This app is already installed!",
          showConfirmButton: true,
        });
        return;
      }
      updatedList = [...existingList, app];
    } else {
      updatedList.push(app);
    }
    localStorage.setItem("Installed", JSON.stringify(updatedList));
    setDisable(true);
    MySwal.fire({
      icon: "success",
      title: "App installed successfully!",
      showConfirmButton: false,
      timer: 1500,
    });
  };

  //........ ....................................................................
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
        <button
          onClick={handleInstalledApp}
          disabled={isDisabled}
          className={`btn mt-5 bg-[#00D390] text-white`}
        >
          {" "}
          {isDisabled ? "Installed" : "Install Now"}
          <span>({size})</span>
        </button>
      </div>
      <div className="mt-5 h-[1px] bg-gray-400 w-full"></div>
      <div>
        <h1 className="font-semibold text-2xl mb-5">Ratings</h1>
        <RatingsChart></RatingsChart>
      </div>
      <div className="mt-5 h-[1px] bg-gray-400 w-full"></div>
      <h1 className="font-semibold text-2xl mb-2">Description</h1>
      <p className="text-gray-600">{description}</p>
      <ErrorAppPage></ErrorAppPage>
    </div>
  );
};

export default AppDetails;
