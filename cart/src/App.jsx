import React from 'react'
import { createBrowserRouter, Outlet, RouterContextProvider, RouterProvider } from 'react-router'
import { Children } from 'react'
import Home from './Pages/home/Home'
import Shop from './Pages/shop/Shop'
import About from "./Pages/about/About"
import Register from './Pages/register/Register'
import './index.css';
import Contactus from './Pages/contact us/Contactus'
import Login from './Pages/login/Login'
import Layout from './Pages/component/Layout'
import { ProtectedRouting } from './Pages/utils/ProtectedRouting'

const App = () => {
  let router=createBrowserRouter([{
      path:'/',element:<Layout/>,children:[
        {path:'/',element:<Home/>},
        {path:'/login',element:<Login/>},
        {element:<ProtectedRouting/>,
          children:[
        {path:'/shop',element:<Shop/>},
        {path:'/about',element:<About/>},
          ]
        },
        {path:'/contact',element:<Contactus/>},
        {path:'/register',element:<Register/>}
      ]
  }])

  return (<RouterProvider router ={router}/> )
}

export default App