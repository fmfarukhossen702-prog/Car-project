import React from "react";
import btn1 from "../assets/BTN1.png";
import btn2 from "../assets/BTN2.png";
import img from "../assets/Heading.png";
import { FaSquareInstagram } from "react-icons/fa6";
import { AiOutlineFacebook } from "react-icons/ai";
import { RiYoutubeLine } from "react-icons/ri";

const Footer = () => {
  return (
    <div className="bg-black ">
      <div className=" border-b border-[#fffdfd41] ">
        <div className="container ">
          <div className=" py-21.25 flex items-center justify-center gap-25   ">
            <div className=" w-[488px] ">
              <h3 className=" text-[36px] font-bold text-white mb-5 ">
                Download our mobile app ⚡️
              </h3>
              <p className="text-[#ffffff81] ">
                Get exclusive access to car rentals with our mobile app.
                Download now and experience convenience on the go.
              </p>
            </div>
            <div className="flex gap-6 items-center">
              <div>
                <img src={btn1} alt="" />
              </div>
              <div>
                <img src={btn2} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className=" py-11 flex px-10 justify-between items-center">
          <div>
            <img src={img} alt="" />
          </div>
          <ul className="flex items-center gap-10 text-white!">
            <li>Rent</li>
            <li>Share</li>
            <li>About us</li>
            <li>Contact</li>
          </ul>
          <div className=" flex gap-4 text-white!">
            <FaSquareInstagram />
            <AiOutlineFacebook />
            <RiYoutubeLine />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
