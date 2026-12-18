import React, { useEffect, useState } from 'react'
import Header from './Common/Header'
import { ToastContainer, toast } from 'react-toastify';

function Dashboard() {

   const[name , setName] = useState("greens")

   const[num , setNum] = useState(100)

   const[data , setData] = useState(true)

   const[mode , setMode] = useState(false)
    
    const handleIncrement = () =>{
      setNum(num + 1)
    }


useEffect(() =>{
  toast.warn("auto trigger")
},[])

 const handleChange = () =>{
  setData(!data)
 }
  

  return (
    <div className={mode ? "lightmode" : "darkmode"}>
       <button>Change Mode</button>
      <ToastContainer/>
      <Header/>
      <h1>This is Dashboard page</h1>
      <h1>{name}</h1>

      <button onClick={handleIncrement}>+</button>
      <h3>{num}</h3>
      <button>-</button>


      <h4>{data ? "You are logged in" : "You are not logged in"}</h4>
      <button onClick={handleChange}>Change</button>
    </div>
  )
}

export default Dashboard
