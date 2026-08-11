import React from "react";
import SecHeading from "./SecHeading";
import img1 from "../assets/Featuredicon.png";
import img2 from "../assets/Featuredicon1.png";
import img3 from "../assets/Featuredicon2.png";
import ServiceCard from "./ServiceCard";

const Services = () => {
  return (
    <div className=" py-25 bg-primary ">
      <div className="container">
        <SecHeading
          className="w-180 text-white! "
          heading="Our Services & Benefits"
          pera="To make renting easy and hassle-free, we provide a variety of services and advantages. We have you covered with a variety of vehicles and flexible rental terms."
        />
        <div className="flex px-8 gap-8! mt-16  ">
          <ServiceCard
            image={img1}
            heading="Quality Choice"
            pera="We offer a wide range of high-quality vehicles to choose from, including luxury cars, SUVs, vans, and more."
          />
          <ServiceCard
            image={img2}
            heading="Affordable Prices"
            pera="Our rental rates are highly competitive and affordable, allowing our customers to enjoy their trips without breaking the bank."
          />
          <ServiceCard
            image={img3}
            heading="Convenient Online Booking"
            pera="With our easy-to-use online booking system, customers can quickly and conveniently reserve their rental car from anywhere, anytime."
          />
        </div>
      </div>
    </div>
  );
};

export default Services;
