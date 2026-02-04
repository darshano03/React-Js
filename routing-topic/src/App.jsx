import React from 'react'
import Nav from './Nav'
import { BrowserRouter, createBrowserRouter, Route, Router, RouterProvider, Routes } from 'react-router-dom'
import Mens from './Mens'
import './index.css'
import { Kids } from './Kids'
import { Genz } from './Genz'
import { Studio } from './Studio'
import { Home } from './Home'
import { Children } from 'react'
import Layout from './Layout'
import { Women } from './Women'

export const App = () => {
    let router = createBrowserRouter([
        {
            path:'/',
            element:<Layout/>,
            children:[
                  {
        index:true,
        path:"/home",
        element:<Home/>
    },
       {
         path:"/mens",
            element:<Mens/>
       },
       {
            path:"/womens",
            element:<Women/>
       },
       {
        path:"/kids",
        element:<Kids/>
       },
       {
        path:"/genz",
        element:<Genz/>
       },
       {
        path:"/studio",
        element:<Studio/>
       }
            ]
        }
        
    ])
  return (
    <>

    <RouterProvider router={router}></RouterProvider>
  
    </>
  )
}




  {/* <BrowserRouter>
    <Nav/>
    <Routes>
        <Route path='/mens' element={<Mens/>}></Route>
    </Routes>
    </BrowserRouter> */}