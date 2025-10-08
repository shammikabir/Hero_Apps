import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Errorpage from "./Errorpage";
import Home from "./Home";
import Details from "./Allapp";
import InstalledApp from "./InstalledApp";
import Allapp from "./Allapp";
import AppDetails from "./AppDetails";
import ErrorAppPage from "./ErrorAppPage";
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
        path: "/Allapp",
        Component: Allapp,
      },
      {
        path: "/Home",
        Component: Home,
      },
      {
        path: "/InstalledApp",
        Component: InstalledApp,
      },
      {
        path: "/AppDetails/:id",
        Component: AppDetails,
        // errorElement: ErrorAppPage,
      },
    ],
  },
]);
