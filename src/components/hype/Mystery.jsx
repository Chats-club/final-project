import React from "react";
import mystery from "/promo-img/Thumbnails-MysteryBonusSep2025A.jpg";
import panel from "/promo-img/PM-MysteryBonus-Sep2025.jpg"
const Mystery = () => {
  return (
    <div>
      <div className="head-mystery">
        <img src={mystery} alt="" className="w-full h-35" />
      </div>
      <div className="body-mystery mt-2">
        <button className="rounded bg-amber-200">Hype</button>
        <h2 style={{ fontSize: "32px", fontWeight: "bold" }}>
          MYSTERY BONUS -Uncover a new mystery earn rewards every minutes at
          Chats.
        </h2>
        <h3>Event time</h3>
        <p>Daily(Exclude Thursday)</p>
        <hr />
               <p class="text-dark mt-2 ">Step into the excitement and uncover a thrilling mystery with every spin! During this exclusive promotion, our dedicated members will have countless opportunities to win enticing rewards on Slot Machines - every single minute.</p>
         <p class="text-dark mt-2 ">Mon | Tue | Wed | Fri : 6:00 PM - 11:59 PM</p>
         <p class="text-dark fw-bold">Prize: $300 | $500</p>
         <p class="text-dark mt-2 ">Saturday: 2:00 PM - 11:59 PM</p>
         <p class="text-dark fw-bold">Prize: $300 | $500 |</p>
         <p class="text-dark mt-2 ">Sunday : 6:00 PM - 11:59 PM</p>
         <p class="text-dark fw-bold">Prize: $300 | $500</p>
         <p class="text-dark mt-2 ">More Spins, More Wins! Every minute counts—each spin could unlock a special reward, keeping the energy high and the prizes rolling. Whether you're chasing a jackpot or enjoying the thrill of the mystery, this promotion is your key to unforgettable gaming moments at Chats.</p>
         <img src={panel} alt="" className='m-auto w-1/2' />
      </div>
    </div>
  );
};

export default Mystery;
