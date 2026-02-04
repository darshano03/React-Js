import React, { Children } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './page/components/Layout'
import Home from './page/home/Home'
import Courses from './page/courses/Courses'
import Contactus from './page/contactUs/Contactus'
import Register from './page/register/Register'
import Login from './page/login/Login'
import Trainers from './page/trainers/Trainers'
import './index.css'
import CreateCourses from './page/admin/CreateCourses'
import EditCourses from './page/admin/EditCourses'
import AdminLogin from './page/admin/AdminLogin'
import ACourses from './page/admin/ViewCourses'
import AdminRouterProtected from './page/admin/utils/AdminRouterProtected'
import { ProtectedRouter } from './page/utils/ProtectedRouter'




const App = () => { 
  

   let router = createBrowserRouter([{
        path:'/',
        element:<Layout/>,
        children:[            
        {path:'/',element:<Home/>}
        ,{path:'/contactus',element:<Contactus/>}
        ,{path:'/login',element:<Login/>}
        ,{path:'register',element:<Register/>}
        ,{
            element:<ProtectedRouter/>,
            children:[
                 {path:'/trainers',element:<Trainers/>}
                ,{path:'/courses',element:<Courses/>}
            ]
        },  
        {
            element:<AdminRouterProtected/>,
            children:[
              ,{path:'viewcourses',element:<ACourses/>}
              ,{path:'createcourses',element:<CreateCourses/>}
              ,{path:'editcourses/:id',element:<EditCourses/>}
            ]
        },{
            path:'adminlogin',
            element:<AdminLogin/>
        }
    ]
    }
])

  return (
        <>
        <RouterProvider router={router}/>
        </>
  )
}

export default App