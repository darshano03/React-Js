import React from 'react'
import HeroSection from './HeroSection'
import FeaturedC from './FeaturedC'
import { ToastContainer } from 'react-toastify'
import Shop from '../shop/Shop'
function Home() {
  let s="java"
  let s1="java"

  console.log(s);
  console.log(s1);
  
  
  return (<>
  <ToastContainer/>
      <HeroSection/>
    <FeaturedC/>
    <br/>
    <br/>
    <Shop/>
  </>

  )
}

export default Home