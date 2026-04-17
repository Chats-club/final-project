import React from "react";
import { Outlet } from "react-router-dom";
import {
  CommentOutlined,
  WhatsAppOutlined,
  FacebookOutlined,
  InstagramOutlined,
  GlobalOutlined,
  FileTextOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import "./ClubInfo.css";
import logo from "/src/assets/images/images.jpeg";
import hero from "/clubinfo-image/main-casino.jpg";
import bar from "/clubinfo-image/bar-counter.jpg";
import vipSlot from "/clubinfo-image/vip-slot.jpg";
import vr from "/clubinfo-image/VR.jpg";
import slot from "/clubinfo-image/slotMC.jpg";
import vn from "/clubinfo-image/vnTable.jpg";
import bj from "/clubinfo-image/weike-blackjack.jpg";
import bacc from "/clubinfo-image/weke-bac.jpg";
import en from "/clubinfo-image/197484.png";
import kr from "/clubinfo-image/197582.png";
import ch from "/clubinfo-image/197375.png";
import mail from "/clubinfo-image/email.png";
import map from "/clubinfo-image/map.png";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const ClubInfo = () => {
  const nav = useNavigate();
  const location = useLocation();

  const hideLayoutRoutes = ["/user/clubinfo/term"];

  const info = hideLayoutRoutes.some((path) =>
    location.pathname.startsWith(path),
  );

  return (
    <>
      {!info && (
        <div className="club flex flex-col justify-center items-center gap-1">
          <img src={logo} alt="" className="w-20 h-20" />
          <h1
            className="font-extrabold"
            style={{ fontSize: "56px", color: "#FF0066" }}
          >
            International Tourist Club
          </h1>
          <h2 style={{ fontSize: "32px" }}>About us</h2>
          <p>
            International Tourist Club The International Tourist Club (ITC) is
            conveniently located in the heart of Ho Chi Minh City ,nested within
            the New World Hotel Saigon Inn, opened in 1995 and International
            Tourist Club is Ho Chi Minh City's premier boutique EGM destination
            , where world-class gaming meets refined hospitality{" "}
          </p>
          <p>
            Featuring state-of-the-art electronic gaming machines , immersive
            e-table games , and an exclusive High Limit area with personalised
            VIP service, Chats-Club offers a seamless and elevated gaming
            experience
          </p>
          <p>
            Open 24/7 , Chats-Club is more than a club - it is a place where
            recognition, connection and bespoke privileges define every
            moment.Enter a new era of pristige,beyond play.
          </p>
          <div className="image-hero mt-1.5 flex gap-2.5 overflow-x-auto scroll-smooth">
            <img src={hero} alt="" className="h-60 w-[320px] shrink-0" />
            <img src={bar} alt="" className="h-60 w-[320px] shrink-0" />
            <img src={vipSlot} alt="" className="h-60 w-[320px] shrink-0" />
            <img src={vr} alt="" className="h-60 w-[320px] shrink-0" />
            <img src={slot} alt="" className="h-60 w-[320px] shrink-0" />
            <img src={vn} alt="" className="h-60 w-[320px] shrink-0" />
            <img src={bj} alt="" className="h-60 w-[320px] shrink-0" />
            <img src={bacc} alt="" className="h-60 w-[320px] shrink-0" />
          </div>
          <h3>Hotline</h3>
          <div className="space-y-3 w-full max-w-3xl">
            {/* ENGLISH */}
            <div className="flex justify-between items-center bg-blue-50 p-3 rounded border mb-2 ">
              <div className="flex items-center gap-2">
                <img src={en} className="h-8 w-8" />
                <p>English</p>
              </div>

              <div className="flex gap-4 text-xl">
                <CommentOutlined />
                <WhatsAppOutlined />
              </div>
            </div>

            {/* KOREAN */}
            <div className="flex justify-between items-center bg-blue-50 p-3 rounded border mb-2">
              <div className="flex items-center gap-2">
                <img src={kr} className="h-8 w-8" />
                <p>Korean</p>
              </div>

              <div className="flex gap-4 text-xl">
                <CommentOutlined />
                <WhatsAppOutlined />
              </div>
            </div>

            {/* CHINESE */}
            <div className="flex justify-between items-center bg-blue-50 p-3 rounded border">
              <div className="flex items-center gap-2">
                <img src={ch} className="h-8 w-8" />
                <p>Chinese</p>
              </div>

              <div className="flex gap-4 text-xl">
                <CommentOutlined />
                <WhatsAppOutlined />
              </div>
            </div>
          </div>
          <h3>Contact</h3>
          <div className="contact w-full max-w-3xl space-y-3">
            {/* EMAIL */}
            <div className="flex items-center gap-3 bg-blue-50 p-3 rounded shadow-sm mb-2">
              <img src={mail} alt="" className="h-6 w-6" />

              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-sm text-gray-600">itcclub1995@gmail.com</p>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="flex items-center gap-3 bg-blue-50 p-3 rounded shadow-sm">
              <img src={map} alt="" className="h-6 w-6" />

              <div>
                <h3 className="font-semibold">Address</h3>
                <p className="text-sm text-gray-600">
                  76 Le Lai, District 1, HCMC
                </p>
              </div>
            </div>

            {/* SOCIAL */}
            <div className="flex justify-center gap-6 text-3xl mt-2">
              <FacebookOutlined className="cursor-pointer hover:text-blue-500 transition" />
              <InstagramOutlined className="cursor-pointer hover:text-pink-500 transition" />
              <GlobalOutlined className="cursor-pointer hover:text-green-500 transition" />
            </div>
          </div>
          <h3>Term</h3>
          <div className="term w-full max-w-3xl space-y-2">
            {/* TERM OF USE */}
            <div
              className="flex justify-between items-center bg-blue-50 p-3 rounded cursor-pointer hover:bg-blue-100 transition mb-2"
              onClick={() => {
                nav("/user/clubinfo/term");
                setInfo(false);
                console.log(location.pathname);
              }}
            >
              <div className="flex items-center gap-2">
                <FileTextOutlined />
                <p className="font-medium">Term of use</p>
              </div>

              <ArrowRightOutlined className="text-gray-500" />
            </div>

            {/* POLICY */}
            <div className="flex justify-between items-center bg-blue-50 p-3 rounded cursor-pointer hover:bg-blue-100 transition">
              <div className="flex items-center gap-2">
                <FileTextOutlined />
                <p className="font-medium">Information privacy policy</p>
              </div>

              <ArrowRightOutlined className="text-gray-500" />
            </div>
          </div>
        </div>
      )}
      <Outlet />
    </>
  );
};

export default ClubInfo;
