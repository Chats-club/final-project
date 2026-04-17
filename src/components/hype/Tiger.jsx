import React from "react";
import tiger from "/promo-img/Thumbnails-TigerOriginal-DEC.jpg";
import panel from "/promo-img/PM-TigerOriginal-DEC.jpg"
import "./Tiger.css"
const Tiger = () => {
  return (
    <div className="Tiger flex flex-col gap-2">
      <div className="head-tiger">
        <img src={tiger} alt="" className="w-full h-35" />
      </div>
      <div className="body-tiger mt-2.5">
        <button className="rounded bg-amber-200">Hype</button>
        <h2 style={{ fontSize: "32px", fontWeight: "bold" }}>
          TIGER JACKPOT - Where Fortune Roars
        </h2>
        <h3>Event time</h3>
        <p>Thursday 06:00 PM-11:59 PM</p>
        <hr />
        <p>
          Bringing more chances to win and nonstop Thursday night excitement.
        </p>
        <p class="text-dark fw-bold fs-5">(1) TIGER JACKPOT</p>
        <p>
          Jackpot Range: <strong>$1,000 – $1,200</strong>
        </p>
        <p>
          Minimum Bet: <strong>$1.5</strong>
        </p>
        <p class="text-dark fw-bold fs-5">(2) MYSTERY TIGER BONUS</p>
        <p>
          Hit randomly with a rain of bonus{" "}
          <strong>for all active machines</strong>
        </p>
        <img src={panel} alt="" className='m-auto w-1/2' />
      </div>
    </div>
  );
};

export default Tiger;
