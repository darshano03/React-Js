import React from 'react'
import Nav from './Nav'
import { Outlet } from 'react-router-dom'
import Footer from './pages/components/Footer'

const Layout = () => {
  return (
    <>
    <Nav/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Layout