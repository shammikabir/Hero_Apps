import React, { useState } from "react";
import useCustomHook from "../hooks/useCustomHook";
import Card from "../Card/card";
import { IoSearch } from "react-icons/io5";
import SkeletonLoader from "../Component/SkeletonLoader";
const Allapp = () => {
  const { apps, loading } = useCustomHook();
  const [search, setsearch] = useState("");
  const term = search.trim().toLocaleLowerCase();
  const searchedApp = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  return (
    <div>
      <div className="text-center">
        <h1 className="text-[55px] font-semibold">Our All Applications</h1>
        <p className="text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div>
        <div className="flex justify-between md:mx-32 mx-4 font-semibold text-xl mb-5 mt-20">
          <h2>({searchedApp.length}) Apps found</h2>
          {
            <label className="input ">
              <IoSearch className="text-gray-400 mt-1 w-[18px]" />
              <input
                value={search}
                onChange={(e) => setsearch(e.target.value)}
                type="search"
                placeholder="Search Apps"
              />
            </label>
          }
        </div>
        {loading ? (
          <SkeletonLoader count={1} />
        ) : (
          <div className="grid md:grid-cols-3  grid-cols-1 gap-5 md:mx-32 mx-4">
            {searchedApp.map((apps) => (
              <Card key={apps.id} apps={apps}></Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Allapp;
