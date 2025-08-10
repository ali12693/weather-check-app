import React, { useContext, useRef } from 'react'
       import "./SearchBar.css"
import { AlldataContext } from '../DataContext'


      
const SearchBar = () => {
       const {setuserLocation,getWeatherCondition,userLocation,inputRef}=useContext(AlldataContext)
      
                   const changeValue=(e)=>{
                         setuserLocation(inputRef.current.value)    
                   }
  return (
      
         
      <div className="input-container">
        <input type="text" placeholder="Enter city name" ref={inputRef} onChange={()=>{
                   changeValue()
        }}     />
        <button onClick={()=>{
                if (!userLocation) {
                  return
                }else{
                  getWeatherCondition()
                    
                }
        }}>Search</button>
      </div>
        
             
  )
}

export default SearchBar
