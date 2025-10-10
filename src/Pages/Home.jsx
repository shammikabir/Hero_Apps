import React from "react";
import bannerImg from "../assets/hero.png";
import useCustomHook from "../hooks/useCustomHook";
import Card from "../Card/card";
import { Link } from "react-router";
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa6";
import States from "../Component/States";
import { SiTicktick } from "react-icons/si";

const Home = () => {
  const { apps } = useCustomHook();
  const featuredApps = apps.slice(0, 9);

  return (
    <div>
      <div className="mx-auto w-full md:w-3/4 lg:w-1/2 text-center">
        <div>
          <h1 className="md:text-[70px] font-bold text-3xl">
            We Build <br />
            <span className="text-[#9F62F2]">Productive</span> Apps
          </h1>
          <p className="text-gray-500 my-3 md:text-sm text-xs ">
            At HERO.IO , we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting.Our goal is to turn your ideas
            into digital experiences that truly make an impact.
          </p>

          <Link
            to="https://play.google.com/store/games?device=windows&pli=1"
            className="btn mx-3 bg-white"
          >
            <FaGooglePlay className="text-blue-400" />
            Google Play
          </Link>
          <Link to="https://www.apple.com/app-store/" className="btn bg-white">
            <FaAppStoreIos className="text-blue-400" />
            App Store
          </Link>
        </div>
      </div>
      <img
        src={bannerImg}
        alt=""
        className="mx-auto md:w-[600px] w-[450px] mt-10"
      />
      <States></States>
      <div className="mt-10 text-center">
        <h2 className="text-4xl font-bold">Trending Apps</h2>
        <p className="text-gray-500 mb-10 text-sm mt-5">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 lg:mx-35  md:mx-10 mx-4  gap-7">
        {featuredApps.map((apps) => (
          <Card key={apps.id} apps={apps}></Card>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <Link
          to="/Allapp"
          className="btn bg-gradient-to-l from-[#632EE3] to-[#9F62F2] text-white   md:btn-md btn-sm w-1/12  "
        >
          {" "}
          <SiTicktick />
          Show All
        </Link>
      </div>
    </div>
  );
};

export default Home;
