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
import AdminLogin from './Pages/admin pages/AdminLogin'
import CreateProducts from './Pages/admin pages/CreateProducts'
import Products from './Pages/admin pages/Products'
import EditProduct from './Pages/admin pages/EditProduct'
import ProtectedRouting2 from './Pages/admin pages/util(admin)/ProtectedRouting2'
import CartPage from './Pages/cart/CartPage.jsx'
import { CartProvider } from './Pages/cart/CartContext1.jsx'

const App = () => {
  let router=createBrowserRouter([{
      path:'/',element:<Layout/>,children:[
        {path:'/',element:<Home/>},
        {path:'/login',element:<Login/>},
        {element:<ProtectedRouting/>,
          children:[
        {path:'/shop',element:<Shop/>},
        {path:'/about',element:<About/>},
        { path: '/cart', element: <CartPage/> },
          ]
        },
        {path:'/contact',element:<Contactus/>},
        {path:'/register',element:<Register/>},
        {path:'/adminlogin',element:<AdminLogin/>},
        {element:<ProtectedRouting2/>,children:[
          {path:'/createproduct',element:<CreateProducts/>},
          {path:'/product',element:<Products/>},
          {path:'/editproduct/:id',element:<EditProduct/>}
        ]}        
      ]
  }])

  return (
    <>
      <CartProvider>
        <RouterProvider router ={router}/>
      </CartProvider>
    </>
   )
}

export default App