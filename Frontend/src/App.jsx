import React from 'react'
import { Routes, Route, Navigate, Router } from 'react-router-dom'
import UserRegistration from './pages/UserRegistration'
import UserLogin from './pages/UserLogin'
import Navbar from './pages/Navbar'
import Home from './pages/Home'
import FeaturedProducts from './pages/FeaturedProducts'
import Footer from './pages/Footer'
import Products from './pages/Products'
import Categories from './pages/Categories'
import BuildPC from './pages/BuildPC'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />}/>
      <Route path="/register" element={<UserRegistration />} />
      <Route path="/login" element={<UserLogin />} />
      <Route path="/home" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/build" element={<BuildPC />} />
    </Routes>
  )
}

export default App