import React from "react";
import fiesta from "/promo-img/Thumb-BOUNTYCanivalHS.jpg";
import panel from "/promo-img/PM-BOUNTYCanivalHS.jpg"
const Fiesta = () => {
  return (
    <div>
      <div className="head-fiesta">
        <img src={fiesta} alt="" className="w-full h-35" />
      </div>
      <div className="body-fiesta m-2.5">
        <button className="rounded bg-amber-200">Hype</button>
        <h2 style={{ fontSize: "32px", fontWeight: "bold" }}>
          SQUID DRAW -Survive the draw & Win the prize
        </h2>   
        <h3>Event time</h3>
        <p>Every Second & Fourth Saturday of the Month | 7:00 PM – 10:00 PM</p>
        <hr />
          <p class="text-dark fs-5 mt-5">
            Mark your calendar for the most electrifying nights of the month!
          </p>
          <p class="text-dark fs-5 mt-5">
            Join us every 2nd and 4th Saturday of the month for a high-energy
            gaming experience.
          </p>
          <p class="text-dark fs-5 mt-5">
            ✨ What makes it exciting: Random $999 Hot Shot prizes awarded
            throughout the night. Rewards can drop every minute — stay in action
            to catch the moment. No minimum bet required — play and enjoy.
            Eligible machines are active during the promotion period. Applicable
            for Slot Machines & ETG
          </p>
          <p class="text-dark fs-5 mt-5" >
            The longer you play, the more chances you have to become the next
            Hot Shot winner.
          </p>
           <img src={panel} alt="" className='m-auto w-1/2'/>
      </div>
    </div>
  );
};

export default Fiesta;
