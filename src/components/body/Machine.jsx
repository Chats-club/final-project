import React from "react";

const Machine = () => {
  const data = [
    {
      image: "/machine-img/IMG_2684.jpg",
      description:
        "BLACK PEARL ROULETTE-Now at Chats where sophistication meets excitement! ",
      title: "The future of classic roulette",
    },
    {
      image: "/machine-img/IMG_2686.jpg",
      description:
        "5 Dragons House-Unleash the Power of All Five!",
      title: "Pearl.Deluxe.Rapid.Riches.Reign",
    },
    {
      image: "/machine-img/IMG_2687.jpg",
      description:
        "TIGER BACCARAT - Now at Chats , where excitements meets elegance",
      title: "Elevate Your Baccarat Experience",
    },
    {
      image: "/machine-img/IMG_2689.jpg",
      description:
        "DRAGON LINK- Exclusively at Chats, the only place in VietNam to experience it !",
      title: "All That Glitters is gold",
    },
    {
      image: "/machine-img/IMG_2690.jpg",
      description:
        "DFDC™ - GRAND DRAGON - Only at Chats,where fortune favors the bold!",
      title: "Five Jackpots.One Grand Destiny",
    },
    {
      image: "/machine-img/IMG_2691.jpg",
      description:
        "5 DRAGONS ULTRA™ - Exclusively at Chats, where the dragons rise again",
      title: "More Dragons.More Power.Ultra Wins",
    }
  ];
  return (
    <>
      {data.map((item, index) => (
        <div key={index} className="mb-4 bg-white rounded-2xl p-6 
             border border-gray-100 shadow-sm
             hover:shadow-md transition">
          <img src={item.image} alt="" className="w-full h-45" />
          <h3 className="text-2xl font-bold mt-2">{item.description}</h3>
          <p className="text-2xl text-shadow-pink-500 font-light">
            {item.title}
          </p>
        </div>
      ))}
    </>
  );
};

export default Machine;
