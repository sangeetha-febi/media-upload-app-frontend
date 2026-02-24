import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from "./components/Login"
import Register from "./components/Register"
import Dashboard from "./components/Dashboard"
import UploadMedia from "./components/UploadMedia"


function App() {
  return (
    <div>

      <>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/register' element={<Register />} />
         
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path="/upload" element={<UploadMedia />} />
           
        </Routes>
      </>
    </div>
  )
}

export default App