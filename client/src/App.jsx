import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Navbar from './components/shared/Navbar'
import Footer from './components/shared/Footer'
import CategorySection from './components/home/CategorySection'
const App = () => {
  return (
    <div>
      <Navbar />  
      
      
      
      <Routes>
        <Route path="/" element={<Home />} />
       <Route path="/Signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
