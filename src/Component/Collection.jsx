import React from "react";
import SecHeading from "./SecHeading";
import ListBtn from "./ListBtn";
import CollectionCard from "./CollectionCard";
import firstCar from "../assets/firstCar.png";
import time from "../assets/time.png";
import auto from "../assets/auto.png";
import people from "../assets/people.png";
import electric from "../assets/gas-station.png";

const Collection = () => {
  return (
    <div className="py-25 bg-[#F5F5F5] ">
      <div className="container">
        <SecHeading
          heading="Our Impressive Collection of Cars"
          pera="Ranging from elegant sedans to powerful sports cars, all carefully selected to provide our customers with the ultimate driving experience."
        />

        <div className=" flex justify-center items-center gap-4 mt-12 mb-16 ">
          <ListBtn title="Popular Car" />
          <ListBtn title="Luxury Car" />
          <ListBtn title="Vintage Car" />
          <ListBtn title="Family  Car" />
          <ListBtn title="Off-Road  Car" />
        </div>

        <div>
          <CollectionCard
            image={firstCar}
            title="Audi A8 L 2022"
            image1={time}
            image2={auto}
            image3={people}
            image4={electric}
          />
        </div>
      </div>
    </div>
  );
};

export default Collection;
