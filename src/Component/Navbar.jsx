import React from "react";
import logoimg from "../assets/logo.png";
import { Link, useNavigate } from "react-router";
import { FaGithub } from "react-icons/fa";
import useCustomHook from "../hooks/useCustomHook";
import LoadingSpinner from "./loadingSpinner";

const Navbar = () => {
  const { loading, handleNavigation } = useCustomHook();
  const navigate = useNavigate();
  if (loading) return <LoadingSpinner />;

  return (
    <div className="navbar bg-base-100 shadow-sm mb-10 ">
      <div className="navbar-start lg:mx-12 md:mx-5 mx-4">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <div
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <button
              onClick={() => handleNavigation(navigate, "/")}
              className="px-5 hover:underline hover:text-[#632EE3]"
            >
              Home
            </button>
            <button
              onClick={() => handleNavigation(navigate, "/Allapp")}
              className="px-5 hover:underline hover:text-[#632EE3]"
            >
              Apps
            </button>
            <button
              onClick={() => handleNavigation(navigate, "/InstalledApp")}
              className="px-5 hover:underline hover:text-[#632EE3]"
            >
              Installation
            </button>
          </div>
        </div>
        <img
          src={logoimg}
          alt=""
          className="lg:w-9 w-6 md:ml-[90px] ml-[-5px]"
        />
        <a className=" lg:text-xl text-sm text-[#9F62F2] px-2 font-semibold">
          HERO.IO
        </a>
      </div>
      <div className="navbar  hidden lg:flex">
        <div className="menu menu-horizontal font-semibold text-[16px]">
          <button
            onClick={() => handleNavigation(navigate, "/")}
            className="px-5 hover:underline hover:text-[#632EE3]"
          >
            Home
          </button>
          <button
            onClick={() => handleNavigation(navigate, "/Allapp")}
            className="px-5 hover:underline hover:text-[#632EE3]"
          >
            Apps
          </button>
          <button
            onClick={() => handleNavigation(navigate, "/InstalledApp")}
            className="px-5 hover:underline hover:text-[#632EE3]"
          >
            Installation
          </button>
        </div>
      </div>
      <Link
        to="https://github.com/shammikabir/Hero_Apps"
        className="btn bg-gradient-to-l from-[#632EE3] to-[#9F62F2] text-white lg:mx-25 md:ml-40 ml-10  md:btn-md btn-sm "
      >
        {" "}
        <FaGithub />
        Contribute
      </Link>
    </div>
  );
};

export default Navbar;
