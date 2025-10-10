import React from "react";
import errorAppimg from "../assets/App-Error.png";
import Footer from "../Component/Footer";
import Navbar from "../Component/Navbar";
import { Link } from "react-router";
const ErrorAppPage = () => {
  return (
    <div>
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <img
            src={errorAppimg}
            alt="Error"
            className="mx-auto mb-4 md:w-full w-50"
          />
          <h2 className="md:text-4xl text-2xl font-semibold m-5">
            OOPS, APP NOT FOUND!
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            The page you are looking for is not available.
          </p>
          <Link
            to="/Allapp"
            className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-lg px-6 py-3  shadow-md"
          >
            Go Back!
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorAppPage;
