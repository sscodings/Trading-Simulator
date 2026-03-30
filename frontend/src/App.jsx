import React from "react";
import Chart from "./assets/charts/line";
import TradingPanel from "./assets/tradingPanel";
export default function App(){
  return <div className="bg-black">
    <Chart/>
    <br />
    <TradingPanel/>
  </div>
}