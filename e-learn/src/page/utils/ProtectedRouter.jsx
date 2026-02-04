import React, { useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import isAuthorized from './Auth'
import { toast } from "react-toastify"

export const ProtectedRouter = () => {
   
    useEffect(()=>{
        if(!isAuthorized()) toast.error("Please login")
    },[isAuthorized()])



    if(!isAuthorized()){
        return<Navigate to='/login' replace/>
    }
     return <Outlet/>
}
