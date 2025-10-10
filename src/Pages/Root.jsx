import React from "react";
import Navbar from "../Component/Navbar";
import { Outlet } from "react-router";
import Footer from "../Component/Footer";

const Root = () => {
  return (
    <div>
      <div className="flex flex-col min-h-screen">
        <Navbar></Navbar>
        <main className="flex-grow">
          <Outlet />
        </main>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default Root;
