import React, { useState } from 'react'
import Style from '../css/form.module.css'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { data, useNavigate } from 'react-router-dom'

const AdminLogin = () => {
    let [form,setform]=useState({
        email:"",
        password:""
    })

    let navigate=useNavigate()

    let change=(e)=>{
        setform({...form,[e.target.name]:e.target.value})
    }

    let submit=(e)=>{
        e.preventDefault()
            let adminDetails={
                "email": form.email,
                "password": form.password
            }
        axios.post('http://localhost:8080/api/admin',adminDetails)
        .then((res)=>{
                
           
            if(res.data.success){
                localStorage.clear()
                toast.success("login successfully")
                setTimeout(() => {
                    navigate('/viewcourses')
                }, 3000);
            localStorage.setItem("userdata",JSON.stringify(res.data.t));
            localStorage.setItem("isLoggedIn","true")
            localStorage.setItem('token1',res.data.t)
            localStorage.setItem('role',"admin")
            localStorage.setItem("token",res.data.t)
            } else toast.error("Invalid details")

        })
        
    }

  return (
    <div className="adminContainer">
        <ToastContainer/>
                <form  className={Style.form1} onSubmit={submit}>
                    <h2>Admin login</h2>
                       <div className={Style.navcont1} >
                          <input type='email' name='email' required  onChange={change}/>
                          <div className={Style.label1}>Email Id</div>
                      </div> 
                        <div className={Style.navcont1}>
                          <input type='password' name='password' required onChange={change}/>
                          <div className={Style.label1}>Password</div>
                      </div>  
        <button>Continue</button>
    </form>
    </div>
  )
}

export default AdminLogin