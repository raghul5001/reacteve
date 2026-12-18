import React from 'react'
import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import Login from './Login'
import Signup from './Signup'
import Dashboard from './Dashboard'

function App() {
  return (
    <div>
     <Router>
        <Routes>
           <Route path='/loginpage' element={<Login/>}/>
           <Route path='/' element={<Signup/>}/>
           <Route path='/dashboard' element={<Dashboard/>}/>
        </Routes>
     </Router>
    </div>
  )
}

export default App
