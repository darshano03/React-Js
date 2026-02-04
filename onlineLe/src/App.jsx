import React from 'react'
import Nav from './Nav'
import './index.css'
import './pages/components/slick/Slick.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Login from './pages/Login'
import Register from './pages/Register'
import Trainers from './pages/Trainers'
import ContactUs from './pages/ContactUs'
import Create from './backendPages/Create'

const App = () => {
    let router=createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children:[{
                path:"/",
                element:<Home/>
            },            {
                path:"/courses",
                element:<Courses/>
            },{
                path:"/contactus",
                element:<ContactUs/>
            },{
                path:"/trainers",
                element:<Trainers/>
            },{
                path:"/login",
                element:<Login/>
            },{
                path:"/register",
                element:<Register/>
            },{
                path:"/create",
                element:<Create/>
            }
            
        ]}
        
    ])
  return (
    < RouterProvider router={router}/>
  )
}

export default App