import React, { useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { toast } from 'react-toastify'
import isAuthorized from '../../admin/utils/AuthAdmin'

const AdminRouterProtected = () => {
    let auth = isAuthorized()

    
    useEffect(()=>{
        if(!auth)   toast.error("Please login ")
    })


    if(!auth){
        return <Navigate to='adminlogin'/>
    }
  return  <Outlet/>
}

export default AdminRouterProtected