import React from "react";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
const Term= () => {

  const nav =useNavigate()
  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-start py-6">
      <div className="w-full bg-white rounded-xl shadow-md p-6">
        
        {/* Header */}
        <div className="flex items-center mb-4 bg-amber-50">
          <ArrowLeftOutlined
            className="text-lg cursor-pointer mr-2"
        onClick={()=>nav(-1)}
          />
          <h3 className="text-gray-500 text-sm flex-1 text-center -ml-6">
            Application Term
          </h3>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold mb-4 leading-snug text-center" style={{color:"tomato"}}>
          Palazzo Club App - Application Terms and Conditions
        </h1>

        {/* Intro */}
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          Welcome to the Palazzo Club App! Before you start using our app,
          please read and agree to the following terms and conditions:
        </p>

        {/* Content */}
        <div className="text-sm text-gray-700 space-y-4 leading-relaxed">
          
          <div>
            <p className="font-semibold">1. Age and Identification Verification:</p>
            <p>a. Users must be at least 18 years old to access and use the Palazzo Club App.</p>
            <p>b. Users are required to provide a valid passport or ID card for age verification.</p>
            <p>c. The app will scan and verify identification for entry.</p>
          </div>

          <div>
            <p className="font-semibold">2. App Usage:</p>
            <p>a. The app is intended for gambling purposes.</p>
            <p>b. Users can redeem vouchers and stay updated on news/events.</p>
            <p>c. Users may receive notifications related to bookings and gameplay.</p>
          </div>

          <div>
            <p className="font-semibold">3. Responsible Gambling:</p>
            <p>a. The app promotes responsible gambling.</p>
          </div>

          <div>
            <p className="font-semibold">5. Intellectual Property:</p>
            <p>a. All content (logos, trademarks, graphics) are protected.</p>
            <p>b. Users cannot reproduce or modify without permission.</p>
          </div>

          <div>
            <p className="font-semibold">6. Privacy and Data Protection:</p>
            <p>a. User data is collected per Privacy Policy.</p>
            <p>b. Using the app means you consent to data processing.</p>
          </div>

          <div>
            <p>
              By accessing and using the app, you agree to all terms. If not,
              please do not use the app. We may update terms anytime.
            </p>
          </div>

          <div>
            <p>
              For questions, please contact customer support.
            </p>
          </div>

          <p className="mt-4">Date: 01/01/2023</p>
        </div>
      </div>
    </div>
  );
};

export default Term;
