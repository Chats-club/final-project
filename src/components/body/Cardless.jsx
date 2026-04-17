import React from "react";
import { createPortal } from "react-dom";
import { UserContext } from "../../UserContext";
import {useContext} from "react"
const Cardless = () => {
  const{setCard}=useContext(UserContext)
  return createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <div className="flex flex-col justify-center items-center gap-8">
          <span className="w-6 h-6 rounded-full bg-blue-200 flex justify-center items-center">X</span>
          <p>You need to link membership to use this feature</p>
          <div className="btn-cardless flex justify-around w-full">
            <button className="text-black bg-mist-500 w-full font-bold p-1" onClick={()=>setCard(false)}>Back</button>
            <button className="text-amber-100 bg-fuchsia-900 w-full font-bold p-1">Link membership</button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default Cardless;
