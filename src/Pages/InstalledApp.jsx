import React, { useEffect, useState } from "react";
import RatingsChart from "../Component/RatingsChart";

const InstalledApp = () => {
  const [install, setinstall] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  useEffect(() => {
    const saveList = JSON.parse(localStorage.getItem("Installed"));
    if (saveList) setinstall(saveList);
  }, []);

  const sortedItem = (() => {
    if (sortOrder === "price-asc") {
      return [...install].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      return [...install].sort((a, b) => b.price - a.price);
    } else {
      return wishlist;
    }
  })();
  return (
    <div className="md:mx-32 mx-4">
      <div className="text-center">
        <h1 className="text-[55px] font-semibold">Our All Applications</h1>
        <p className="text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div className="flex justify-between py-5 items-center mt-10">
        <h1 className="text-xl font-semibold ">
          ({install.length}) Apps Found.
        </h1>

        {
          <label className="form-control  max-w-xs">
            <select
              className="select select-bordered"
              // value={sortOrder}
              // onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="none">Sort by size</option>
              <option value="price-asc">Low-&gt;High</option>
              <option value="price-desc">High-&gt;Low</option>
            </select>
          </label>
        }
      </div>
      {
        <div className="space-y-3">
          {install.map((p) => (
            <div key={p.id} className="bg-base-100 shadow border-gray-500">
              <div className="flex justify-between items-center">
                <div className="">
                  <figure>
                    <img
                      className="w-full h-28 object-cover p-3 rounded-2xl "
                      src={p.image}
                      alt={p.name}
                    />
                  </figure>
                  <div className="">
                    <h3 className="">{}</h3>
                    <p className="text-base-content/70">{}</p>
                  </div>
                </div>

                <button
                  // onClick={() => handleRemove(p.id)}
                  className="btn btn-outline mx-3"
                >
                  Remove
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
