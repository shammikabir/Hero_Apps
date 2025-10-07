import React from "react";
import useCustomHook from "../hooks/useCustomHook";
import Card from "../Card/card";

const Details = () => {
  const { product } = useCustomHook();
  return (
    <div>
      <div>
        <div className="flex justify-between m-5">
          <h2>Card:{product.length} found</h2>
          {
            <button to="" className="btn ">
              Search
            </button>
          }
        </div>
        <div className="grid grid-cols-3 gap-5">
          {product.map((productCard) => (
            <Card key={productCard.id} productCard={productCard}></Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Details;
