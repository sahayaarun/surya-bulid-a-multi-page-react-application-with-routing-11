import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './Components/Home'
import Navbar from './Components/Navbar'
import Users from './Components/Users'

function App() {
  return (
    <div>
      <Navbar />
      <Routes >
        
      <Route path='/' element={<Home />} />
      <Route path='users' element={<Users/>} />

      </Routes> 

      
    </div>
  )
}

export default App
