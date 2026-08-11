import React from 'react'

const ServiceCard = ({image,heading,pera}) => {
  return (
    <div className=" w-[384px] flex flex-col gap-4 items-center ">
      <div>
        <img src={image} alt="" />
      </div>
      <h3 className=" font-semibold text-center text-xl text-white  "> {heading}</h3>
      <p className=" text-center  text-[#D6D6D6] "> {pera} </p>
    </div>
  );
}

export default ServiceCard
