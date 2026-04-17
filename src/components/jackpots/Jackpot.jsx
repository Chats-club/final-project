import React from "react";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { Tabs } from "antd";
import "./Jackpot.css";
import History from "./History";
import JpHistory from "./JpHistory";
const Jackpot = () => {
  return (
    <div>
      <div className="footer-jp h-14 flex items-center justify-between px-4 bg-gray-800 text-white">
        {/* LEFT: BACK */}
        <ArrowLeftOutlined className="text-xl cursor-pointer" />

        {/* CENTER: TITLE */}
        <h1 className="text-lg font-semibold">Jackpot</h1>

        {/* RIGHT: EMPTY để cân layout */}
        <div className="w-6"></div>
      </div>
      <Tabs
        className="mt-0.5"
        defaultActiveKey="1"
        items={[
          {
            label: "Jackpot",
            key: "1",
            children: <JpHistory />,
          },
          {
            label: "History",
            key: "2",
            children: <History />,
          },
        ]}
      />
    </div>
  );
};

export default Jackpot;
