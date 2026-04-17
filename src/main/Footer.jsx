import React from "react";
import {
  GiftOutlined,
  HomeOutlined,
  SwapOutlined,
  BankOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
const Footer = () => {
  const nav = useNavigate();
  return (
    <div className="footer">
      <div className="flex justify-between gap-30 p-1 bg-blue-400 text-amber-100 h-12">
        <div
          className="flex flex-col items-center cursor-pointer"
          onClick={() => nav("voucher")}
        >
          <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
            <GiftOutlined style={{ fontSize: 22 }} />
          </div>
          <span className="text-xs mt-1 font-extrabold">MyVoucher</span>
        </div>

        <div
          className="flex flex-col items-center cursor-pointer"
          onClick={() => nav("redeem")}
        >
          <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
            <SwapOutlined style={{ fontSize: 22 }} />
          </div>
          <span className="text-xs mt-1 font-extrabold">Redeem</span>
        </div>

        <div
          className="flex flex-col items-center cursor-pointer"
          onClick={() => nav("/user")}
        >
          <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
            <HomeOutlined style={{ fontSize: 22 }} />
          </div>
          <span className="text-xs mt-1 font-extrabold">Home</span>
        </div>

        <div
          className="flex flex-col items-center cursor-pointer"
          onClick={() => nav("clubinfo")}
        >
          <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
            <BankOutlined style={{ fontSize: 22 }} />
          </div>
          <span className="text-xs mt-1 font-extrabold">Club info</span>
        </div>

        <div
          className="flex flex-col items-center cursor-pointer"
          onClick={() => nav("me")}
        >
          <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
            <UserOutlined style={{ fontSize: 22 }} />
          </div>
          <span className="text-xs mt-1 font-extrabold">Me</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
