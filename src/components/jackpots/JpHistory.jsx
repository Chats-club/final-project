import React from "react";

const JpHistory = () => {
  return (
    <div>
      <div className="body-jp">
        <h2 className="text-center w-full bg-blue-100 p-2 font-semibold rounded">
          Link Jackpot
        </h2>

        {/* TITLE */}

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-2 text-left">Name ↓↑</th>
                <th className="p-2 text-center">Current ↓↑</th>
                <th className="p-2 text-center">Max ↓↑</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">Dragon Link Grand</td>
                <td className="p-2 text-center text-green-600 font-semibold">
                  $180,437.00
                </td>
                <td className="p-2 text-center">Unlimited</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">Lion Link Grand</td>
                <td className="p-2 text-center text-green-600 font-semibold">
                  $65,743.00
                </td>
                <td className="p-2 text-center">Unlimited</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">Prosperity Link Grand</td>
                <td className="p-2 text-center text-green-600 font-semibold">
                  $23,141.00
                </td>
                <td className="p-2 text-center">Unlimited</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* p1 jackpots */}
        <h2 className="text-center w-full bg-blue-100 p-2 font-semibold rounded">
          P1 Jackpot
        </h2>

        <div className="overflow-x-auto mt-2">
          <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-2 text-left">Name ↓↑</th>
                <th className="p-2 text-center">Current ↓↑</th>
                <th className="p-2 text-center">Max ↓↑</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">P1 R1</td>
                <td className="p-2 text-center text-green-600 font-semibold">
                  $107,932.98
                </td>
                <td className="p-2 text-center">$110,000.00</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">P1 R2</td>
                <td className="p-2 text-center text-green-600 font-semibold">
                  $107,273.30
                </td>
                <td className="p-2 text-center">$110,000.00</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">P1 R6 VERY VIP AREA</td>
                <td className="p-2 text-center text-yellow-500 font-bold">
                  $83,669.00
                </td>
                <td className="p-2 text-center">$88,888.00</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">P1 R3</td>
                <td className="p-2 text-center">$55,788.32</td>
                <td className="p-2 text-center">$60,000.00</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">P1 R4</td>
                <td className="p-2 text-center">$31,519.00</td>
                <td className="p-2 text-center">$38,888.00</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">P1 R5</td>
                <td className="p-2 text-center">$26,077.13</td>
                <td className="p-2 text-center">$30,000.00</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">P1 R7</td>
                <td className="p-2 text-center">$10,472.30</td>
                <td className="p-2 text-center">$11,000.00</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">P1 R8</td>
                <td className="p-2 text-center">$5,224.22</td>
                <td className="p-2 text-center">$6,000.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* rl jackpots */}
        <h2 className="text-center w-full bg-blue-100 p-2 font-semibold rounded">
          RL Jackpot
        </h2>

        <div className="overflow-x-auto mt-2">
          <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="p-2 text-left">Name ↓↑</th>
                <th className="p-2 text-center">Current ↓↑</th>
                <th className="p-2 text-center">Max ↓↑</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t hover:bg-gray-50">
                <td className="p-2 font-medium">RL PJP Platinum</td>
                <td className="p-2 text-center text-yellow-500 font-bold">
                  $18,487.00
                </td>
                <td className="p-2 text-center text-gray-500">N/A</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">RL PJP Gold</td>
                <td className="p-2 text-center text-green-600 font-semibold">
                  $5,645.00
                </td>
                <td className="p-2 text-center text-gray-500">N/A</td>
              </tr>

              <tr className="border-t hover:bg-gray-50">
                <td className="p-2">RL PJP Silver</td>
                <td className="p-2 text-center">$512.00</td>
                <td className="p-2 text-center text-gray-500">N/A</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default JpHistory;
