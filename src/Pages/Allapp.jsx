import React, { useState } from "react";
import useCustomHook from "../hooks/useCustomHook";
import Card from "../Card/card";
import { IoSearch } from "react-icons/io5";
import SkeletonLoader from "../Component/SkeletonLoader";
import LoadingSpinner from "../Component/loadingSpinner";
import ErrorAppPage from "./ErrorAppPage";
const Allapp = () => {
  const { apps, loading } = useCustomHook();
  const [search, setsearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setsearch(value);
    setSearchLoading(true);

    // Clear previous timeout if exists
    if (window.searchTimeout) clearTimeout(window.searchTimeout);

    // Set new timeout
    window.searchTimeout = setTimeout(() => {
      setSearchLoading(false);
    }, 340);
  };

  const term = search.trim().toLocaleLowerCase();
  const searchedApp = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  return (
    <div>
      <div className="text-center md:mx-0 mx-4">
        <h1 className="md:text-[55px] text-5xl font-semibold">
          Our All Applications
        </h1>
        <p className="text-gray-400 mt-4">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      <div>
        <div className="flex  justify-between lg:mx-35 md:mx-10 mx-4 font-semibold text-xl mb-5 mt-20">
          <h2>({searchedApp.length}) Apps found</h2>

          {
            <label className="input ">
              <IoSearch className="text-gray-400 mt-1 w-[18px]" />
              <input
                value={search}
                onChange={handleSearch}
                type="search"
                placeholder="Search Apps"
              />
            </label>
          }
        </div>
        {loading || searchLoading ? (
          <LoadingSpinner></LoadingSpinner>
        ) : searchedApp.length === 0 ? (
          <p className="text-center text-gray-500 text-xl mt-10">
            No apps found
          </p>
        ) : (
          <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 lg:mx-32 md:mx-10 mx-4">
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
