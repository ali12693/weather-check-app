import React from "react";
import "./ForeCast.css";
import SingleDayForeCast from "./SingleDayForeCast";
import { useContext } from "react";
import { AlldataContext } from "../DataContext";
      
const ForeCast = () => {
    const {Weather}=  useContext(AlldataContext)
  return (
    <div className="fore-cast">
      <h1>Weather forecast of three days </h1>
      {!Weather?<div style={{display:"flex",justifyContent:"center",width:"100%"}}>
                <p style={{color:'white',fontSize:'25px',fontWeight:"400"}}>...getting weather data</p>
               </div>:<SingleDayForeCast/>}
             
    </div>
  );
};

export default ForeCast;
