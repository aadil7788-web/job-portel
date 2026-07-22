import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import signup from './pages/Signup'
import Login from './pages/Login'
import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'
const App = () => {
  return (
    <div>
      <Navbar />  
      <Home />
      <Footer />
      
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
       <Route path="/signup" element={<signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default App
