import React, { useEffect } from 'react'
import { Navigate, Outlet } from "react-router"
import isAuthorized from './Auth'
import { toast } from "react-toastify"

export const ProtectedRouting = () => {
   
    useEffect(()=>{
        if(!isAuthorized()) toast.error("Please login")
    },[isAuthorized()])



    if(!isAuthorized()){
        return<Navigate to='/login' replace/>
    }else
     return <Outlet/>
}
