import React from "react";
import logoimg from "../assets/logo.png";
import { Link, NavLink, useNavigate } from "react-router";
import { FaGithub } from "react-icons/fa";
import useCustomHook from "../hooks/useCustomHook";
import LoadingSpinner from "./loadingSpinner";

const Navbar = () => {
  const { loading, handleNavigation, active } = useCustomHook();
  const navigate = useNavigate();
  if (loading) return <LoadingSpinner />;

  return (
    <div className="navbar bg-base-100 shadow-sm mb-10 px-6 lg:px-12">
      <div className="navbar-start flex items-center gap-2 lg:mx-20 md:mx-5">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li>
              <button
                onClick={() => handleNavigation(navigate, "/")}
                className={`px-5 ${
                  active === "/"
                    ? "text-[#632EE3] underline"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation(navigate, "/Allapp")}
                className={`px-5 ${
                  active === "/Allapp"
                    ? "text-[#632EE3] underline"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Apps
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigation(navigate, "/InstalledApp")}
                className={`px-5 ${
                  active === "/InstalledApp"
                    ? "text-[#632EE3] underline"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                Installation
              </button>
            </li>
          </ul>
        </div>

        <img src={logoimg} alt="logo" className="w-8 lg:w-10" />
        <button
          onClick={() => handleNavigation(navigate, "/")}
          className={`text-[#9F62F2] font-semibold text-lg lg:text-xl ${
            active === "/"
              ? "text-[#9F62F2] font-semibold text-lg lg:text-xl hover:text-blue-600 "
              : "text-[#9F62F2] font-semibold text-lg lg:text-xl hover:text-blue-600"
          }`}
        >
          HERO.IO
        </button>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal font-semibold text-[16px]">
          <li>
            <button
              onClick={() => handleNavigation(navigate, "/")}
              className={`px-5 ${
                active === "/"
                  ? "text-[#632EE3] underline"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavigation(navigate, "/Allapp")}
              className={`px-5 ${
                active === "/Allapp"
                  ? "text-[#632EE3] underline"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Apps
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavigation(navigate, "/InstalledApp")}
              className={`px-5 ${
                active === "/InstalledApp"
                  ? "text-[#632EE3] underline"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Installation
            </button>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        <Link
          to="https://github.com/shammikabir/Hero_Apps"
          className="btn bg-gradient-to-l from-[#632EE3] to-[#9F62F2] text-white flex items-center gap-2 btn-sm md:btn-md lg:mx-20 md:mx-10 "
        >
          <FaGithub />
          Contribute
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
