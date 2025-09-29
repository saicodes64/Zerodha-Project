import React from "react";
import { Route, Routes } from "react-router-dom";
import { GeneralContextProvider } from "./GeneralContext";
import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import Intraday from "./Intraday";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <WatchList />
        <div className="content">
        <Routes>
  <Route path="" element={<Summary />} />       {/* /home */}
  <Route path="orders" element={<Orders />} />  {/* /home/orders */}
  <Route path="intraday" element={<Intraday />} />
  <Route path="holdings" element={<Holdings />} />
  <Route path="positions" element={<Positions />} />
  <Route path="funds" element={<Funds />} />
  <Route path="apps" element={<Apps />} />
</Routes>
        </div>
      </GeneralContextProvider>
    </div>
  );
};

export default Dashboard;