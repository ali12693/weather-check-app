import React from "react";
import "./ShowWeather.css";
import weather_img from "../../assets/weatherimg.jpg";
import { useState } from "react";
import { useEffect } from "react";
import { useContext } from "react";
import { AlldataContext } from "../../DataContext";

const ShowWeather = () => {

  const { userLocation,Weather,setWeather,setuserLocation,inputRef } = useContext(AlldataContext);
               
   const resetAll=()=>{
            
                setWeather(null)
                setuserLocation(null)
                    inputRef.current.value=""
   }

  

  return (
    <div className="show-weather">
               {!Weather?<div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
                <p style={{color:'white',fontSize:'25px',fontWeight:"400"}}>...getting weather data</p>
               </div>:<>
                 <div style={{display:"flex",flexDirection:"column",gap:"10px",justifyContent:"center",alignItems:"center"}}><h2 className="location">Location : {userLocation}</h2>
                        <button onClick={()=>{
                               resetAll()
                        }} style={{backgroundColor:"red",color:"white",padding:"10px",border:"none",outline:"none",cursor:"pointer",borderRadius:"5px",fontSize:"22px",fontWeight:"400",width:"8rem",height:"2.5rem"}}>Reset all</button>
                 </div>
                          
             
      <div className="show-weather-container">
        <div>
          <img src={Weather.current.condition.icon
} alt="" />
          <p className="temperature">{Weather.current.temp_c}°C</p>
        </div>
        <p className="weather-display">{Weather.current.condition.text}</p>
      </div>

      <div className="weather-conditions">
        <div>
          <p>Humidity</p>
          <h3>{Weather.current.humidity
}</h3>
        </div>
        <div>
          <p>Wind</p>
          <h3>{Weather.current.
wind_kph}</h3>
        </div>
        <div>
          <p>Pressure</p>
          <h3>{
Weather.current.pressure_in}</h3>
        </div>
        <div>
          <p>Feel-like</p>
          <h3>{Weather.current.
feelslike_c}</h3>
        </div>
      </div></>}
              
           
     
    </div>
  );
};

export default ShowWeather;
