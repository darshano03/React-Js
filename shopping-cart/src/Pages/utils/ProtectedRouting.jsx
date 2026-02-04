import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router'
import isAuthorized from './Auth'
import { toast } from "react-toastify"
import Loginpop from '../login/Loginpop'

export const ProtectedRouting = () => {
   let[ispop,setpop]=useState(false)
    useEffect(()=>{
        if(!isAuthorized()) toast.error("Please login")
        setpop(true)
    },[isAuthorized()])



    if(!isAuthorized()){
        return(
            <>
            {ispop && <Loginpop onClose={()=> setpop(false)}/>}
            </>
        )
        
    }
     return <Outlet/>
}
