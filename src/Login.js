import React, { useState } from 'react'
import "./Login.scss"

function Login() {
  const[loginuname , setLoginuname] = useState('')
  const[loginpass , setLoginPass] = useState('')

   const[signupuname , setSignupuname] = useState(localStorage.getItem("Username"))
   const[signupass , setsignupass] = useState(localStorage.getItem("Password"))


   const handleLogin = () =>{
    if(loginuname == '' || loginpass == ''){
      alert("Pls fill all the details")
    }else if(loginuname == signupuname && loginpass == signupass){
      alert("Login success")
    }else{
      alert("Invalid creds")
    }
   }
  return (
    <div>
      <h1 className='loginn'>This is Login page</h1>
    <form onSubmit={handleLogin}>
         <input type='text' placeholder='Enter the username' value={loginuname}  onChange={(e) => setLoginuname(e.target.value)}/>
          <input type='password' placeholder='Enter the password' value={loginpass}  onChange={(e) => setLoginPass(e.target.value)}/>
   
           <button type='submit'>Login</button>
           </form>
    </div>
  )
}

export default Login
