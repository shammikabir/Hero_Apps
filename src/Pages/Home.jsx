import React from "react";
import bannerImg from "../assets/hero.png";
import useCustomHook from "../hooks/useCustomHook";
import Card from "../Card/card";
import { Link } from "react-router";

const Home = () => {
  const { product } = useCustomHook();
  const featuredCard = product.slice(0, 6);

  return (
    <div>
      <h2>Banner image</h2>
      <img src={bannerImg} alt="" />
      <div className="flex justify-between m-5">
        <h2>Card</h2>
        {
          <Link to="/Details" className="btn ">
            See All Card
          </Link>
        }
      </div>
      <div className="grid grid-cols-3 gap-5">
        {featuredCard.map((productCard) => (
          <Card key={productCard.id} productCard={productCard}></Card>
        ))}
      </div>
    </div>
  );
};

export default Home;
