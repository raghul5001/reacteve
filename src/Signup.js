import React, { useState } from 'react'
import mountains from "./Images/mountains.jpg"
import wall from "./Images/wall.jpg"
import Header from './Common/Header'
import { ToastContainer, toast } from 'react-toastify';

function Signup() {


  const[fname , setFname] = useState('')
  const[lname , setLname] = useState('')
  const[uname , setUname] = useState('')
  const[pass , setPass] = useState('')
  const[num , setNum] = useState('')

   const handleSubmit = (e) =>{
    e.preventDefault()

     if(fname == '' || lname == '' ||  uname == '' || pass == '' || num == ''){
      toast.error("Pls fill all the details")
     }else{
      localStorage.setItem("Username" , uname)
      localStorage.setItem("Password" , pass)
      toast.success("Signup success")

      setTimeout(() => {
          window.location.href = "/loginpage"
      },5000)
     
     } 
   }

  return (
    <div>
      <ToastContainer/>
      <Header/>
      <h1>This is Signup page</h1>

      <form onSubmit={handleSubmit}>
       <input type='text' placeholder='Enter the firstname' value={fname} onChange={(e) => setFname(e.target.value)}/>
        <input type='text' placeholder='Enter the lastname' value={lname} onChange={(e) => setLname(e.target.value)}/>
         <input type='text' placeholder='Enter the username' value={uname}  onChange={(e) => setUname(e.target.value)}/>
          <input type='password' placeholder='Enter the password' value={pass}  onChange={(e) => setPass(e.target.value)}/>
           <input type='number' placeholder='Enter the phone number' value={num} onChange={(e) => setNum(e.target.value)}/>

           <button type='submit'>Signup</button>
            </form>

          
    </div>
  )
}

export default Signup
