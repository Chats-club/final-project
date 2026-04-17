import React from "react";
import { ArrowLeftOutlined } from "@ant-design/icons";
import reserve from "/service-img/IMG_2699.jpg";
import game from "/service-img/img.icons8.com.png";
import service from "/service-img/IMG_2700.jpg";
import fab from "/service-img/img.icons8.com-2.png";
const Service = () => {
  return (
    <div className="flex flex-col justify-center items-center">
      <div className="footer-sv flex bg-gray-800 justify-center items-center gap-150 p-20 w-full">
        <ArrowLeftOutlined className="h-6 w-6 rounded-full bg-blue-100 justify-center items-center" />
        <h1>Services</h1>
        <p></p>
      </div>
      <div className="div1 h-50 bg-cyan-100 ">
        <img src={reserve} alt="" className="h-45 w-200 m-1" />
        <span className="flex justify-start items-center gap-3">
          <img src={game} alt="" className="h-10 w-10" />
          <p>MACHINE RESERVATION</p>
        </span>
      </div>
      <div className="div2 h-50 bg-cyan-100 m-4">
        <img src={service} alt="" className="h-45 w-200 m-1" />
        <span className="flex justify-start items-center gap-x-3 p-1">
          <img src={fab} alt="" className="h-5 w-8" />
          <p>F&B</p>
        </span>
      </div>
    </div>
  );
};

export default Service;
