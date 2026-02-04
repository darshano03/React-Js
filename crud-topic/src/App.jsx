import React, { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout'
import { Children } from 'react'
import Adduser from './pages/Adduser'
import Edituser from './pages/Edituser'
import Login from './pages/Login'
import Register from './pages/Register'
import Listuser from './pages/Listuser'
import './index.css'

export const App = () => {
   let [users, setUsers] = useState([]);
  
    let adduser = (user) => {
      setUsers([...users, { id: Date.now(), ...user }]);
    };

    let deleteUser = (id)=>{
      setUsers(users.filter((i) => i.id != id))

    }
  
    let router = createBrowserRouter([
        {
            path:'/',
            element:<Layout/>,
            children:[
                {
                    path:"/",
                    element:<Listuser users={users} deleteUser={deleteUser}/>
                },
                {
                
                path:'/adduser',
                element:<Adduser adduser={adduser}/>
            },
            {
                path:'/edituser',
                element:<Edituser/>
            },
              {
                path:'/login',
                element:<Login/>
            },
              {
                path:'/register',
                element:<Register/>
            },

            ]
        }
    ])
  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}
