import React from 'react'
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import img from '../assets/Ellipse.png'


const Customer = () => {
  return (
    <div className=" bg-white py-30 ">
      <div className="container">
        <div className="flex justify-between items-center ">
          <h3 className=" text-[40px] font-bold "> What Our Customers Say</h3>
          <div className="flex items-center gap-4 ">
            <div className=" w-16 h-16 rounded-full flex border justify-center hover:bg-black hover:text-white duration-300  items-center border-[#C0C0C0] ">
              <FaArrowLeft className=" text-[#C0C0C0] " />
            </div>
            <div className=" w-16 h-16 rounded-full flex border justify-center hover:bg-black hover:text-white duration-300  items-center border-[#C0C0C0] ">
              <FaArrowRight className=" text-[#C0C0C0] " />
            </div>
          </div>
        </div>
        <p className=" w-276 font-semibold text-[32px] text-[#0F0F0F]  tracking-[-0.20px] py-15  ">
          “I was really impressed with the level of service I received from this
          car rental company. The process was smooth and easy, and the car I
          rented was in excellent condition. The staff was friendly and helpful,
          and I felt well taken care of throughout my rental period. I would
          definitely recommend this company to anyone looking for a premium car
          rental experience.”
        </p>
        <div className="flex items-center gap-6">
          <div>
            <img src={img} alt="" />
          </div>
          <div>
            <h5 className="text-2xl mb-1.5 font-bold ">Lokman Hossain </h5>
            <p className="text-xl text-[#737373]!  ">
              From <span className=' font-semibold '>Texas</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Customer
