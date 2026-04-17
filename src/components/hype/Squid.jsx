import React from 'react'
import squid from "/promo-img/Thumanil_Squidraw-_no_day.png"
import panel from "/promo-img/z7011366011390_b08350de4a7ec648c5d4ccabc82df5b1.jpg"
import "./Squid.css"
const Squid = () => {
  return (
    <div className="Squid flex flex-col gap-2" >
      <div className="head-squid ">
       <img src={squid} alt="" className='w-full h-35' />
      </div>
      <div className="body-squid">
        <button className= "block rounded bg-amber-200 pt-1.5">Hype</button>
        <h2 style={{fontSize:"32px",fontWeight:"bold"}}>SQUID DRAW -Survive the draw & Win the prize</h2>
        <hr />
         <p className="text-dark mt-3 fs-5">
            The game of chance has never been this thrilling — more suspense, bigger prizes, and your chance to win like never before!
          </p>
          <p className="text-4xl mt-2.5 text-fuchsia-400">Collect Ticket:07:00AM - 08:30PM On Monday</p>
          <p><span className="text-dark fw-bolder fs-4">First Draw </span>- Prizes up to $5,000.</p>
          <ul>
            <li>Earn tickets by playing Slots & ETGs (1,000+ pts, max 1 tix per day)</li>
            <li>Draw at 9:00 PM | Monday</li>
          </ul>
          <p><span className="text-dark fw-bolder fs-4">Second Draw </span>- Prizes up to $3,000 +++ </p>
          <ul>
            <li>All non-winning tickets from the First Draw roll into the Grand Prize.</li>
            <li>Grand Prize = ( Remaining 1st Draw Tickets x Minimum $100/ticket) + $ 3,000 from Palazz</li>
            <li>Draw at 10:30 PM | Monday</li>
            <li>Tickets will be eliminated one by one until only the final ticket remains — the Grand Winner.</li>
            <li>Only one ticket will survive — and that’s the winner of the Second Draw.</li>
            <li>Eliminated players present in-house will still receive FreePlay bonuses by tier (Bronze $100 | Silver $200 | Gold $300 | Platinum $400 | Palladium $500).</li>
          </ul>
          <p className='mb-2'>Be present to claim your prize — or lose your chance!</p>
          <img src={panel} alt="" className='m-auto w-1/2'/>
      </div>
    </div>
  )
}

export default Squid
