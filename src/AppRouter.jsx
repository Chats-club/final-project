import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Body from "./main/Body";
import Header from "./main/Header";
import App from "./App";
import Jackpot from "./components/jackpots/Jackpot";
import Service from "./components/service/Service";
import Squid from "./components/hype/Squid";
import Tiger from "./components/hype/Tiger";
import Mystery from "./components/hype/Mystery";
import Fiesta from "./components/hype/Fiesta";
import Memory from "./components/hype/Memory";
import MyVoucher from "./components/footer/MyVoucher";
import ClubInfo from "./components/footer/ClubInfo";
import Redeem from "./components/footer/Redeem.jsx";
import Me from "./components/footer/Me.jsx";
import Term from "./components/footer/Term.jsx";
import Hero from "./Hero.jsx";
import Register from "./components/auth/Register.jsx";
import Login from "./components/auth/Login.jsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Hero />,
  },
  {
    path: "register",
    element: <Register />,
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "user/:id",
    element:  <App />,
 
    
    children: [
      {
        index: true,
        element: (
          <>
            <Header /> <Body />
          </>
        ), // 👈 Body là trang chính
      },
      {
        path: "jackpots",
        element: <Jackpot />,
      },
      {
        path: "services",
        element: <Service />,
      },
      {
        path: "squid",
        element: <Squid />,
      },
      {
        path: "tiger",
        element: <Tiger />,
      },
      {
        path: "mystery",
        element: <Mystery />,
      },
      {
        path: "fiesta",
        element: <Fiesta />,
      },
      {
        path: "memory",
        element: <Memory />,
      },
      {
        path: "voucher",
        element: <MyVoucher />,
      },
      {
        path: "clubinfo",
        element: <ClubInfo />,
        children: [
          {
            path: "term",
            element: <Term />,
          },
        ],
      },
      {
        path: "redeem",
        element: <Redeem />,
      },
      {
        path: "me",
        element: <Me />,
      },
    ],
  },
]);
export default function AppRouter() {
  return <RouterProvider router={routes} />;
}
