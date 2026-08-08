import React from 'react'

const CollectionCard = ({
  image,
  title,
  image1,
  image2,
  image3,
  image4,

}) => {
  return (
    <div className=" w-[384px] p-2 bg-white  rounded-[20px] ">
      <img src={image} alt="" className=" mb-2" />
      <div className=" p-4  text-black ">
        <h5 className=" font-semibold text-xl "> {title} </h5>
        <div className="flex py-3.5 ">
          <h3 className=" font-extrabold text-[32px] ">78.90</h3>
          <p className=" font-semibold text-[#00000052] ">
           
          </p> <span className=' mt-4'> /day </span>
        </div>
        <div className="w-full flex px-4 justify-between py-2 rounded-[16px] bg-[#F6F6F6] ">
          <div className="flex flex-col justify-center   gap-1  items-center ">
            <div>
              <img src={image1} alt="" />
            </div>
            <p className=" text-[14px] font-medium text-black "> 4,000 </p>
          </div>
          <div className="flex flex-col justify-center   gap-1 items-center ">
            <div>
              <img src={image2} alt="" />
            </div>
            <p className=" text-[14px] font-medium text-black "> Auto </p>
          </div>
          <div className="flex flex-col justify-center  gap-1  items-center ">
            <div>
              <img src={image3} alt="" />
            </div>
            <p className=" text-[14px] font-medium text-black "> 4 Person </p>
          </div>
          <div className="flex flex-col justify-center   gap-1 items-center ">
            <div>
              <img src={image4} alt="" />
            </div>
            <p className=" text-[14px] font-medium text-black "> Electric</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionCard
