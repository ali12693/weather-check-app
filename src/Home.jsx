import React from "react";
import "./Home.css";
import DropDown from "./DropDown/DropDown";
import SearchBar from "./SearchBar/SearchBar";
import ShowWeather from "./Component/ShowWeather/ShowWeather";
import ForeCast from "./Forecast/ForeCast";
import DataContext from "./DataContext";

    
const Home = () => {
  return (
    <div className="home-container">
            <div className="home-child">
                 <h1>Weather app</h1>
             <SearchBar/>  
          <DropDown/>
          <ShowWeather/>
            </div>
            <ForeCast/> 
            <DataContext/>
    </div>
  );
};

export default Home;
