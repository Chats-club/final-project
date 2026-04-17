import React from "react";
import "./Body.css";
import { useNavigate } from "react-router-dom";
import { Tabs } from "antd";
import Promotion from "../components/body/Promotion";
import Machine from "../components/body/Machine";
import Squid from "../components/hype/Squid";
import {
  WalletOutlined,
  GiftOutlined,
  TrophyOutlined,
  AppstoreOutlined,
} from "@ant-design/icons";
import rose from "../assets/images/images.jpeg";
import { useContext } from "react";
import { UserContext } from "../UserContext";
const Body = () => {
  const { setCard } = useContext(UserContext);
  const nav = useNavigate();
  return (
    <>
      <div className="body">
        <div className="main-container flex flex-col justify-center items-center ">
          <div className="flex justify-between gap-60 p-1">
            <div
              className="flex flex-col items-center cursor-pointer"
              onClick={() => {
                setCard(true);
              }}
            >
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <WalletOutlined style={{ fontSize: 22 }} />
              </div>
              <span className="text-xs mt-2">Cardless</span>
            </div>

            <div
              className="flex flex-col items-center cursor-pointer"
              onClick={() =>
                window.open(
                  "https://www.rosewoodhotelgroup.com/en-us/",
                  "_blank",
                )
              }
            >
              <img
                src={rose}
                alt=""
                className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center"
              />

              <span className="text-xs mt-2">RoseWood</span>
            </div>

            <div
              className="flex flex-col items-center"
              onClick={() => nav("jackpots")}
            >
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer">
                <TrophyOutlined style={{ fontSize: 22 }} />
              </div>
              <span className="text-xs mt-2">Jackpot</span>
            </div>
            <div
              className="flex flex-col items-center"
              onClick={() => nav("services")}
            >
              {/* vòng tròn */}
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shadow-sm cursor-pointer">
                <AppstoreOutlined style={{ fontSize: 22, color: "#555" }} />
              </div>

              {/* text */}
              <span className="text-xs mt-2 text-gray-600">Services</span>
            </div>
          </div>
          <div className="loading-bar">
            <div className="progress"></div>
          </div>
        </div>

        <Tabs
          className="m-2.5"
          defaultActiveKey="1"
          items={[
            {
              label: "Hype",
              key: "1",
              children: (
                <div className="mt-2 max-w-5xl mx-auto p-2">
                  <Promotion />
                </div>
              ),
            },
            {
              label: "Events",
              key: "2",
              children: "Tab 2",
            },
            {
              label: "Machine",
              key: "3",
              children: (
                <div className="mt-2 max-w-5xl mx-auto p-2">
                  <Machine />
                </div>
              ),
            },
          ]}
        />
      </div>
    </>
  );
};

export default Body;
