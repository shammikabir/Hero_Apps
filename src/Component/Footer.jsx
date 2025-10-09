import React from "react";
import logo from "../assets/logo.png";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { TfiSupport } from "react-icons/tfi";
const Footer = () => {
  return (
    <footer className="bg-[#001931] text-white h-auto mt-20 ">
      <div className="flex flex-wrap justify-between items-center">
        <div className=" md:mx-32 mx-10 pt-10 gap-2 items-center">
          <img src={logo} alt="" className="w-[35px]" />
          <p className="text-xl my-2">HERO.IO</p>
          <p>We provide Productive Apps</p>
        </div>
        <ul className="font-light mt-8 mx-10">
          <p className="font-semibold mb-2">Services</p>
          <li>Android App Development</li>
          <li>iOS App Development</li>
          <li>Cross-Platform Apps</li>
          <li>UI/UX Design</li>
        </ul>
        <ul className="font-light mt-8 mx-10">
          <p className="font-semibold mb-2">Support Services</p>
          <li>24/7 Customer Support</li>
          <li>Bug Fixing & App Updates</li>
          <li>Feedback & Feature Request</li>
        </ul>

        <div className="mt-8 mr-20 mx-10">
          <h4 className="text-white font-semibold mb-2">Social Links</h4>
          <ul className="space-y-1 text-sm font-extralight">
            <div className="flex items-center gap-2">
              <FaSquareXTwitter />
              <li>@CS — Ticket System</li>
            </div>
            <div className="flex items-center gap-2">
              <FaFacebookSquare />
              <li>@CS — Ticket System</li>
            </div>
            <div className="flex items-center gap-2">
              <FaLinkedin />
              <li>@CS — Ticket System</li>
            </div>
            <div className="flex items-center gap-2">
              <TfiSupport />
              <li>support@cst.com</li>
            </div>
          </ul>
        </div>
        <div className="mx-15 h-[1px] bg-gray-600 w-full my-10"></div>
      </div>
      <p className="text-center pb-6 font-extralight text-sm">
        Copyright © 2025 - All right reserved
      </p>
    </footer>
  );
};

export default Footer;
