import React from "react";
import errorAppimg from "../assets/App-Error.png";
import Footer from "../Component/Footer";
import Navbar from "../Component/Navbar";
import { Link } from "react-router";
const ErrorAppPage = () => {
  return (
    <div>
      <div>
        <div className="flex items-center justify-center">
          <div>
            <img src={errorAppimg} alt="" />
            <h2 className="text-5xl font-semibold m-3">
              Oops, page not found!
            </h2>
            <p className="text-center text-gray-500 text-l">
              The page you are looking for is not available.
            </p>
            <Link
              to="/Allapp"
              className="btn center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-center mx-56 mt-5 px-10"
            >
              Go Back!
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorAppPage;
