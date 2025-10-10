import React, { useEffect, useState } from "react";
import RatingsChart from "../Component/RatingsChart";
import { LuDownload } from "react-icons/lu";
import { FaStar } from "react-icons/fa";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const InstalledApp = () => {
  const MySwal = withReactContent(Swal);
  const [install, setinstall] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");

  // localstorage ...........................................
  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("Installed"));
    if (saveList) setinstall(saveList);
  }, []);
  if (!install.length)
    return <p className="text-3xl text-center font-bold">No App Installed</p>;

  //  shorting functionality................................................
  const parseDownloads = (value) => {
    return Number(value.replace("M", ""));
  };
  const sortedItem = (() => {
    if (sortOrder === "downloads-asc") {
      return [...install].sort(
        (a, b) => parseDownloads(a.downloads) - parseDownloads(b.downloads)
      );
    } else if (sortOrder === "downloads-desc") {
      return [...install].sort(
        (a, b) => parseDownloads(b.downloads) - parseDownloads(a.downloads)
      );
    } else {
      return install;
    }
  })();

  // remove functionality..................................................
  const handleRemove = (id) => {
    MySwal.fire({
      title: "Are you sure?",
      text: "You want to uninstall this app!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, uninstall it!",
      cancelButtonText: "No, keep it",
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        const existingList =
          JSON.parse(localStorage.getItem("Installed")) || [];
        const updatedList = existingList.filter((a) => a.id !== id);

        // UI instant update
        setinstall((prev) => prev.filter((p) => p.id !== id));

        localStorage.setItem("Installed", JSON.stringify(updatedList));

        MySwal.fire({
          icon: "success",
          title: "App uninstalled successfully!",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    });
  };

  //.....................................................................
  return (
    <div className="lg:mx-32 md:mx-10 mx-4">
      <div className="text-center">
        <h1 className="text-[55px] font-semibold">Our All Applications</h1>
        <p className="text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="flex justify-between py-5 items-center mt-10">
        <h1 className="text-xl font-semibold ">
          ({sortedItem.length}) Apps Found.
        </h1>

        {
          <label className="form-control  max-w-xs">
            <select
              className="select select-bordered"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="none">Sort by size</option>
              <option value="downloads-asc">Low-&gt;High</option>
              <option value="downloads-desc">High-&gt;Low</option>
            </select>
          </label>
        }
      </div>
      {
        <div className="space-y-3">
          {sortedItem.map((p) => (
            <div key={p.id} className="bg-base-100 shadow border-gray-500">
              <div className="flex justify-between items-center">
                <div className="flex items-start gap-2">
                  <figure>
                    <img
                      className="w-full h-25 object-cover p-3 rounded-2xl "
                      src={p.image}
                      alt={p.name}
                    />
                  </figure>
                  <div className="mt-7 font-semibold">
                    <h3 className="font-semibold text-[15px]">
                      {p.title} : {p.shortDesc}
                    </h3>
                    <div className="flex gap-5 mt-2">
                      <div className="flex gap-1 items-center text-[#04bf84] ">
                        <LuDownload />
                        <p>{p.downloads}</p>
                      </div>
                      <div className="flex gap-2 items-center text-orange-400">
                        <FaStar />
                        <p>{p.ratingAvg}</p>
                      </div>

                      <p className="text-gray-400">{p.size}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleRemove(p.id)}
                  className="btn  bg-[#00D390] text-white mx-3"
                >
                  Uninstall
                </button>
              </div>
            </div>
          ))}
        </div>
      }
    </div>
  );
};

export default InstalledApp;
