import React from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "antd";
import "./Hero.css";
import logo from "/hero-image/main-casino.jpg";
import flag from "/src/assets/images/images.jpeg";
import { LoginOutlined, UserOutlined } from "@ant-design/icons";
const { Meta } = Card;
const Hero = () => {
  const games = [
    { game: "Slot Machine", img: "hero-image/slotMC.jpg" },
    { game: "Roulette Machine", img: "hero-image/RL.jpg" },
    { game: "Diamond Card Game", img: "hero-image/DC.jpg" },
    { game: "VN-Tables Machine", img: "hero-image/vnTable.jpg" },
    { game: "Weike Baccarat", img: "hero-image/weke-bac.jpg" },
    { game: "Weike BlackJack", img: "hero-image/weike-blackjack.jpg" },
  ];
  const nav = useNavigate();
  return (
    <div className="hero w-full">
      <video autoPlay muted loop playsInline className="bg-video">
        <source src="/hero-image/stars.mp4" type="video/mp4" />
      </video>
      <div className="footer-hero flex flex-col justify-center items-center w-full ">
        <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 ">
          {/* TOP BAR */}
          <div className="flex justify-between items-center w-full max-w-6xl mb-8">
            {/* FLAG */}
            <img
              src={flag}
              alt=""
              className="h-20 w-20 rounded-full border-2 border-white object-cover"
            />

            {/* LOGIN / REGISTER */}
            <div className="flex gap-8">
              {/* LOGIN */}
              <div
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => nav("login")}
              >
                <LoginOutlined className="text-3xl group-hover:text-yellow-400 transition" />
                <span className="text-sm tracking-wide mt-1 group-hover:text-yellow-400">
                  LOGIN
                </span>
              </div>

              {/* REGISTER */}
              <div
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => nav("register")}
              >
                <UserOutlined className="text-3xl group-hover:text-yellow-400 transition" />
                <span className="text-sm tracking-wide mt-1 group-hover:text-yellow-400">
                  REGISTER
                </span>
              </div>
            </div>
          </div>
          <span className="banner">INTERNATIONAL TOURIST CLUB</span>
          <p className="opacity-80">
            An All Leisure, Integrated Entertainment Club In VietNam
          </p>
          <img src={logo} alt="" className="h-90 w-screen " />
        </div>
      </div>
      <div className="about m-2">
        <h2 className="text-dark font-extrabold">About</h2>
        <span className="text-2xl  text-gray-500">
          Located in Ho Chi Minh City, the International Tourist Club is a
          popular club offering a wide range of gaming options. Established in
          1995, it features diverse slot machines including progressive,
          traditional, and video slots. The VIP Roulette room provides an
          exclusive gaming experience. While traditional gaming tables are not
          available, visitors can enjoy the elegant setting of Catwalk and Chats
          Slot Gaming Centre for evening entertainment.
        </span>
        <hr></hr>
      </div>
      <div className="container flex justify-center items-center gap-3 mb-2">
        <h4 class="text-primary fs-2 fw-bolder">Our Service</h4>
        <h4 class="text-success fs-2">Our E-Games</h4>
      </div>
      <div className="main-content mt-5 flex flex-col gap-12">
        <div className="container-service">
          <div className="row">
            <div className="col-sm-2 mt-1 text-center fw-bolder  align-items-center justify-content-center">
              <h4 className="text-primary fw-bolder">Our Service</h4>
            </div>
            <div className="col-sm-8">
              <img src="/hero-image/bar-counter.jpg" alt="" className="mb-2" />
              <img src="/hero-image/bar.jpg" alt="" />
            </div>
          </div>
        </div>
        <div className="container-game">
          <div className="row">
            <div className="container-game">
              <div className="row">
                <div className="col-sm-2 mt-1">
                  <h4 className="text-success fw-bolder text-center">
                    Our E-Games
                  </h4>
                </div>
                <div className="col-sm-10 game-grid">
                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {games.map((item) => (
                      <Card
                        className=" custom-card transition-transform duration-300 hover:scale-105" 
                        key={item.id}
                        hoverable
                       
                        cover={
                          <img
                            draggable={false}
                            alt={item.game}
                            src={item.img}
                            className="h-80  object-cover"
                          />
                        }
                      >
                        <Meta title={item.game}/>
                      </Card>
                    ))}
                  </div>
                  <div className="vip grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="vip-card w-full">
                      <h5 className="text-warning fw-bold fs-5 mb-2 ">
                        VIP-Slot Machine
                      </h5>
                      <div className="aspect-video overflow-hidden rounded-xl">
                        <img
                          src="/hero-image/vip-slot.jpg"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="vip-card w-full">
                      <h5 className="text-info fw-bold fs-5 mb-2">
                        VIP-Roulette Machine
                      </h5>
                      <div className="aspect-video overflow-hidden rounded-xl">
                        <img
                          src="/hero-image/VR.jpg"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="container-fluid mt-5">
        <mark class="text-primary fw-light fs-1">
          THE INTERNATIONAL TOURIST CLUB ENTRY REQUIREMENTS FOR FOREIGN GUESTS
          :{" "}
        </mark>
        <span class="text-dark fs-4">
          Under the pilot framework, The International Tourist Club will operate
          under strict government supervision and implement comprehensive
          safeguards to ensure safe and transparent participation. These include
          government-mandated entry controls, responsible gaming programs, and
          social protection measures aligned with the principles of responsible
          entertainment.
        </span>
      </div>
    </div>
  );
};

export default Hero;
