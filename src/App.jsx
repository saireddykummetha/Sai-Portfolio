import { useState } from 'react'
import './App.css'
import React from 'react'
import Navbar from './Compounents/Navbar'
import Home from './Compounents/Home'
import About from './Compounents/About'
import Portfolio from './Compounents/Portfolio'
import Footer from './Compounents/Footer'
import Contact from './Compounents/Contact'
import { Toaster } from 'react-hot-toast'

function App() {


  return (
   <>
    <div>
        <Navbar />
        <Home />
        <About />
        <Portfolio />
        <Contact />
        <Footer />
      </div>
      <Toaster />
   </>
  )
}

export default App
