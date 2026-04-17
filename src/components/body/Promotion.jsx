import React from "react";
import { useNavigate } from "react-router-dom";
const Promotion = () => {
  const nav=useNavigate()
  const data = [
    {
      image: "/promo-img/Thumb-DAILYBUY-IN.jpg",
      description: "DAILY BUY-IN - Get Up to 15% Back Instantly",
      period: "Monday|Tuesday|Wednesday",
    },
    {
      image: "/promo-img/Thumanil_Squidraw-_no_day.png",
      description: "SQIUD DRAW - Survive the draw & Win the prize",
      period: "Draw on Monday 9:00PM & 10:30PM",
      path:"squid"
    },
    {
      image: "/promo-img/Thumbnails-TigerOriginal-DEC.jpg",
      description: "TIGER JACKPOT - Where Fortune Roars",
      period: "Every Thursday 6:00 PM - 11:59 PM",
      path:"tiger"
    },
    {
      image: "/promo-img/Thumbnails-MysteryBonusSep2025A.jpg",
      description:
        "MYSTERY BONUS-Uncover a new mystery earn rewards every minutes at Chats",
      period: "Daily (Exclude Thursday)",
      path:"mystery"
    },
    {
      image: "/promo-img/Thumb-BOUNTYCanivalHS.jpg",
      description: "SATURDAY FIESTA HOT SHOT-Lucky strikes Fast",
      period:
        "Every Second & Fourth Saturday of the Month | 7:00 PM – 10:00 PM",
      path:"fiesta"
    },
    {
      image: "/promo-img/Thumbnail-The-Memory-Markers.jpg",
      description: "THE MEMORY MARKERS-Rewarding our valued members",
      period: "Platinum & Gold 10/04 | Silver 11/04 | Bronze 12/04",
      path:"memory"
    }
  ];
  function handleNavigation(i){
    const pathName =data[i]
    nav(pathName.path)
  }
  return (
    <>
    {data.map((item,index)=>
    <div key ={index} className="mb-4 bg-white rounded-2xl p-6 
             border border-gray-400 shadow-sm
             hover:shadow-md transition cursor-pointer" onClick={()=>handleNavigation(index)}>
        <img src={item.image} alt="" className="w-full h-45" />
        <h3 className="text-2xl font-bold mt-2">{item.description}</h3>
        <p className="text-2xl text-shadow-pink-500 font-light">{item.period}</p>
      </div>
    )}
      
    </>
  );
};

export default Promotion;
