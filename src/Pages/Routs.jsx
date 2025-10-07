import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Errorpage from "./Errorpage";
import Home from "./Home";
import Details from "./details";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Errorpage></Errorpage>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/Details",
        Component: Details,
      },
      {
        path: "/Home",
        Component: Home,
      },
    ],
  },
]);
