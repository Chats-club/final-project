import React from "react";
import "./Redeem.css"
import {
  ArrowLeftOutlined,
  BellOutlined,
  GiftOutlined,
} from "@ant-design/icons";
import { Card } from "antd";
import gift1 from "/redeem-imgage/IMG_2718.jpg";
import gift2 from "/redeem-imgage/IMG_2719.jpg";
const { Meta } = Card;
const Redeem = () => {
  return (
    <div >
      <div className="header-redeem h-12 bg-gray-500 flex justify-between">
        <div className="div1 flex justify-center items-center m-3 gap-3">
          <ArrowLeftOutlined className="bg-amber-200 rounded-full h-6 w-6 justify-center items-center" />
          <h1>Redeem</h1>
        </div>
        <div className="div2 flex justify-center items-center m-3 gap-3">
          <div className="gift flex bg-amber-50 gap-1.5">
            <GiftOutlined />
            <h1 style={{ color: "yellowgreen", fontWeight: "bold" }}>
              My Voucher
            </h1>
          </div>
          <BellOutlined style={{ fontSize: "24px" }} />
        </div>
      </div>
      <div className="body-redeem flex flex-col justify-start">
        <div className="flex justify-between items-center px-3 gap-90">
          <h1 className="font-bold text-lg">Hot Deal</h1>
          <p className="text-blue-500 cursor-pointer">View all</p>
        </div>
        <div className="div flex gap-2.5 overflow-x-auto scroll-smooth ">
          <Card
            className="flex-none"
            hoverable
            style={{ width: 240 }}
            cover={<img draggable={false} alt="example" src={gift1} />}
          >
            <Meta
              title="FF Jacquard Flat Pouch Medium"
              description={
                <div className="flex justify-between gap-3.5 ">
                  <p style={{ fontSize: "12px" }}>$PZD 745</p>
                  <p style={{ fontSize: "12px" }}>181 DAYS LEFT</p>
                </div>
              }
            />
          </Card>

          <Card
            className="flex-none"
            hoverable
            style={{ width: 240 }}
            cover={<img draggable={false} alt="example" src={gift2} />}
          >
            <Meta
              title="FF Squared Bifold Wallet"
              description={
                <div className="flex justify-between gap-3.5 ">
                  <p style={{ fontSize: "12px" }}>$PZD 700</p>
                  <p style={{ fontSize: "12px" }}>273 DAYS LEFT</p>
                </div>
              }
            />
          </Card>
        </div>
        <div className="div"></div>
        <div className="div"></div>
        <div className="div"></div>
      </div>
    </div>
  );
};

export default Redeem;
