import React, { useEffect, useRef, useState } from "react";
import { createContext } from "react";
export const AlldataContext = createContext();

const DataContext = ({ children }) => {
  const [userLocation, setuserLocation] = useState(null);
  const [Weather, setWeather] = useState(null);
   const inputRef=useRef(null)
  console.log("running");

  const getUserLocation = () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { longitude, latitude } = pos.coords;

      const data = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      );
      try {
        const responce = await data.json();

        const exactLocation = responce.address.state_district;
        console.log(exactLocation);
      setuserLocation(exactLocation)
      } catch (error) {
        if (error) {
          console.log(error);
        }
      }
    });
  };
  const getWeatherCondition = async () => {
    if (!userLocation) {
      const data = await fetch(
        "https://api.weatherapi.com/v1/forecast.json?key=82f62d0b3cd4415c81c115419250808&q=islamabad&days=3&aqi=no"
      );

      try {
        const getData = await data.json();

        setWeather(getData);
      } catch (error) {
        if (error) {
          console.log(error);
        }
      }
    } else {
      const data = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=82f62d0b3cd4415c81c115419250808&q=${userLocation}&days=3&aqi=no`
      );
      try {
        const getData = await data.json();
           
           
        setWeather(getData);
      } catch (error) {
        if (error) {
          throw new error
        }
      }
    }
  };

  useEffect(() => {
    getUserLocation();
    getWeatherCondition();
  }, []);
     console.log(Weather);
     

  return (
    <AlldataContext.Provider
      value={{ userLocation, setuserLocation, Weather, getWeatherCondition,inputRef,setWeather }}
    >
      {children}
    </AlldataContext.Provider>
  );
};

export default DataContext;
