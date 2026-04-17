import React from "react";
import logo from "../assets/images/images.jpeg";
import { BellOutlined, CommentOutlined } from "@ant-design/icons";
import "./Header.css";
const Header = () => {
  return (
    <div className="header">
      <div className="bg-gray-800 flex flex-col justify-center items-center">
        <img src={logo} alt="itc" className="w-15 h-15 mt-1" />
        <div className="icon flex gap-0.5">
          <CommentOutlined style={{ fontSize: "30px" }} />
          <BellOutlined style={{ fontSize: "30px" }} />
        </div>
        <h1 className="mt-0.5">International Tourist Club</h1>
        <h2>BEYOND PLAY,</h2>
        <h2>INTO PRESTIGE</h2>
      </div>
    </div>
  );
};

export default Header;
