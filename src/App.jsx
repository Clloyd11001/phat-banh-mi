import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from './components/NavBar'

import Hero from './sections/Hero'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

import Menu from './pages/Menu'
import AboutUs from './pages/AboutUs'
// import Experience from './pages/Experience'

const App = () => {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Contact />
              <Footer />
            </>
          }
        />

        <Route path="/menu" element={<Menu />} />
  <Route path="/about" element={<AboutUs />} />
        {/* <Route path="/experience" element={<Experience />} /> */}
      </Routes>
    </BrowserRouter>
  )
}

export default App