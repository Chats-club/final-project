import React from "react";
import { api } from "/src/components/auth/apiAuth.js";
import { useEffect, useState } from "react";

const History = () => {
  const [jackpot, setJackpot] = useState([]);
  useEffect(() => {
    api
      .get("/p1-jackpot")
      .then((res) => {
        console.log(res.data);
        setJackpot(res.data);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <div>
      <h2 className="text-center w-full bg-blue-100 p-1.5">P1 Jackpot</h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="p-2 text-left">DATE ↓↑</th>
              <th className="p-2 text-center">JACKPOT ↓↑</th>
              <th className="p-2 text-center">MC ↓↑</th>
              <th className="p-2 text-center">AMOUNT ↓↑</th>
            </tr>
          </thead>

          <tbody>
            {jackpot.map((item, index) => (
              <tr key={index} className="border-t hover:bg-gray-50">
                <td className="p-2">{item.date}</td>
                <td className="p-2 text-center font-medium">{item.jackpot}</td>
                <td className="p-2 text-center">{item.machine}</td>
                <td className="p-2 text-center text-green-600 font-semibold">
                  {item.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;
