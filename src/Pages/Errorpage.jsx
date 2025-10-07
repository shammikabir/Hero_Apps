import React from "react";
import errorImg from "../assets/error-404.png";
import Navbar from "../Component/Navbar";
import Footer from "../Component/footer/Footer";
import { Link } from "react-router";
import Home from "./Home";

const Errorpage = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div className="flex items-center justify-center">
        <div>
          <img src={errorImg} alt="" />
          <h2 className="text-5xl font-semibold m-3">Oops, page not found!</h2>
          <p className="text-center text-gray-500 text-l">
            The page you are looking for is not available.
          </p>
          <Link
            to="/Home"
            className="btn center bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-center mx-56 mt-5 px-10"
          >
            Go Back!
          </Link>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Errorpage;
