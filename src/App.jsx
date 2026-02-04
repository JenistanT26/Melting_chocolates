import React from 'react'
import SmoothScroll from './SmoothScroll'
import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './pages/Hero'
import Parallax from './pages/Parallax'
import Quality from './pages/Quality'
import Taste from './pages/Taste'

const App = () => {
  return (
    <>
    <SmoothScroll>
      <Header />
      <Hero />
      <Taste />
      <Quality />
      <Parallax />
      <Footer />
    </SmoothScroll>
    {/* <Header />
    <Hero />
    <Taste />
    <Quality />
    <Parallax />
    <Footer /> */}
    </>
  )
}

export default App