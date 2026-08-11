import React from "react";
import Navbar from "../Component/Navbar";
import Banner from "../Component/Banner";
import Brand from "../Component/Brand";
import Collection from "../Component/Collection";
import Choose from "../Component/Choose";
import Services from "../Component/Services";
import Customer from "../Component/Customer";
import Footer from "../Component/Footer";


const Home = () => {
  return (
    <div>
      <div className="bg-[#000000] pb-35  ">
        <Navbar />
        <Banner />
      </div>
      <Brand/>
      <Collection/>
      <Choose/>
      <Services/>
      <Customer/>
      <Footer/>
    </div>
  );
};

export default Home;
