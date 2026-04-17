import React from "react";
import memory from "/promo-img/Thumbnail-The-Memory-Markers.jpg";
const Memory = () => {
  return (
    <div>
      <div className="head-memory">
        <img src={memory} alt="" className="w-full h-35" />
      </div>
      <div className="body-memory mt-2.5">
           <button className="rounded bg-amber-200">Hype</button>
        <h2 style={{ fontSize: "32px", fontWeight: "bold" }}>
          THE MEMORY MARKERS-Rewarding our valued members
        </h2>  
        <hr />
              <p>Palazzo Club proudly presents "The Memory Markers," a special promotion rewarding our valued members with a one-time FreePlay redemption. Earn the minimum required points in the previous month to redeem Free Play on the designated day.
</p>
          <p class="text-dark fw-bold fs-4">Redemption Schedule:</p>
          <ul >
           <li class="text-success fw-bolder">Platinum Member</li>
           <li>Visit Palazzo 7:00 AM - Midnight 2 January 2026</li>
           <li> Minimum 5,000pts. Get $1,000</li>
          </ul>

          <ul>
          <li class="text-success fw-bolder">Gold Member</li>
          <li>Visit lialazzo 7:00 AM - Midnight 2 January 2026</li>
          <li>Minimum 3,000pts. Get $500</li>
          </ul>
          <ul>
          <li class="text-success fw-bolder">Silver Members</li>
          <li>Visit Palazzo 7:00 AM - Midnight 3 January 2026</li>
          <li>Minimum 2,000pts. Get $200 </li>
          </ul>
          <ul>
          <li class="text-success fw-bolder">Bronze Members</li>
          <li>Visit Palazzo 7:00 AM - Midnight 4 January 2026</li>
          <li>Minimum 2,000pts. Get $100 </li>
          </ul>
          <p>We extend our gratitude to our esteemed members and look forward to celebrating with you during these special days. Mark your calendar and enjoy this exclusive reward.</p>
      </div>
    </div>
  );
};

export default Memory;
