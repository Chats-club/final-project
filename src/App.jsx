import "./App.css";
import { NavLink, Outlet } from "react-router-dom";
import Header from "./main/Header";
import Body from "./main/Body";
import Footer from "./main/Footer";
import { useLocation } from "react-router-dom";
import Cardless from "./components/body/Cardless";
import { useState } from "react";
import { UserContext } from "./UserContext";

function App() {

  const [card, setCard] = useState(false);
  const location = useLocation();

  const hideFooterRoutes = [
    "/user/jackpots",
    "/services",
    "/user/squid",
    "/user/tiger",
    "/user/mystery",
    "/fiesta",
    "/memory",
     "/user/me",
     "/user/clubinfo/term"
     
    
  ];

  const isShowFooter = !hideFooterRoutes.includes(location.pathname);

  return (
    <>
      <UserContext.Provider value={{ card, setCard }}>
        {card && <Cardless />}
        <main>
          <Outlet />
        </main>
        {isShowFooter && <Footer />}
      </UserContext.Provider>
    </>
  );
}

export default App;
