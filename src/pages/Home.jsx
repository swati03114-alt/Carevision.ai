import React from 'react'
import Header from '../componets/Header'
import Hero from '../componets/Hero'
import About from '../componets/About'
import Contact from '../componets/Contact'
import ClientTestimonials from '../componets/ClientTestimonials'
import Services from '../componets/Services'
import Footer from '../componets/Footer'

function Home() {
  return (
    <div>
      <Header/>
      <Hero/>
      <Services/>
      <About/>
      <Contact/>
      <ClientTestimonials/>
      <Footer/>
    </div>
  )
}

export default Home
