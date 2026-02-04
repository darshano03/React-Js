import React, { useEffect } from 'react'
import isAuthorized2 from './Auth'
import { toast } from 'react-toastify'
import { Navigate, Outlet } from 'react-router'



const ProtectedRouting2 = () => {
    useEffect(()=>{
        if(!isAuthorized2()) toast.error("Please login")
    },[isAuthorized2()])



    if(!isAuthorized2()){
        return<Navigate to='/adminlogin' replace/>
    }
     return <Outlet/>
}

export default ProtectedRouting2