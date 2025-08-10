import React from "react";
import "./SingleDayForeCast.css";
import weather_img from "../../src/assets/weatherimg.jpg"
import { useContext } from "react";
import { AlldataContext } from "../DataContext";

            
const SingleDayForeCast = () => {
  const {Weather}=  useContext(AlldataContext)
       
  
  return (
    <div className="single-day-fore-cast" >
                  {
                  Weather.forecast.forecastday.map((data,index)=>{
                                 return    <div className="single-day-fore-cast-container" key={index}>
           <img src={data.day.condition.icon} alt="" />
        <div className="forecast-grid">
          <div className="item">
            <h3>day</h3>
            <p>{index+1}</p>
          </div>
          <div className="item">
            <h3>date</h3>
            <p>{data.
date}</p>
          </div>
          <div className="item">
            <h3>temperature</h3>
            <p>{data.day.
avgtemp_c}</p>
          </div>
          <div className="item">
            <h3>Pressure</h3>
            <p>{data.day.
maxwind_kph}</p>
          </div>
          <div className="item">
            <h3>Humidity</h3>
            <p>{data.day.avghumidity
}</p>
          </div>
          <div className="item "  style={{marginTop:"12px"}}>
               <h3>weather</h3>
            <p>{data.day.condition.text}</p>
          </div>
        </div>
      </div>
                  })
               }



   
    </div>
  );
};

export default SingleDayForeCast;
