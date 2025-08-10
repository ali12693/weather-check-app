import React, { useContext, useRef } from 'react'
import { AllCities } from '../CitiesData'
    import "./DropDown.css"
import { AlldataContext } from '../DataContext'
      
     
    
const DropDown = () => {
       const {setuserLocation,userLocation,inputRef}=useContext(AlldataContext)
         const selectRef=useRef()
       const handleChange=()=>{
                 let selectedKey=selectRef.current.value
                           inputRef.current.value=AllCities[selectedKey]
                           setuserLocation(inputRef.current.value)
       }
  return (
    <div className='drop-down'>
      <p>Check weather of cities in pakistan</p>
         <select  name="" id="drop-down-select" ref={selectRef} onChange={()=>{
                  handleChange()
         }}
         >
             {Object.keys(AllCities).map((item,index)=>{
              return <option value={item} key={index}>
                {item}
              </option>
             })}
         </select>
    </div>
  )
}

export default DropDown

