import React, { useState } from 'react'
import styles from '../register/register.module.css'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'


const AdminLogin = () => {
    
let navigate=useNavigate()

let[form,setform]=useState({
    email:"",
    password:""
})

let onchange=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
}
let onSubmit=(e)=>{
    e.preventDefault();
    axios.get(`http://localhost:3000/admin?email=${form.email}&&password=${form.password}`)
    .then((res)=>{
        if(res.data.length>0){
            localStorage.clear()
          localStorage.setItem("userdata",JSON.stringify(res.data))
          localStorage.setItem("LoggedIn","true")
          localStorage.setItem("token2",res.data)
          localStorage.setItem("token",res.data)
          localStorage.setItem("role","admin")
            toast.success("login successfully")
            setTimeout(() => {
                navigate('/product')
            }, 3000);
        }else toast.error("Invalid details")
    })
}
  return (
    <div className="adminloginContainer">
        <ToastContainer/>
        <form onSubmit={onSubmit} className={styles.form1}>
                <h1>Admin Login</h1>
               
                <div className={styles.navcont1}>
                  <input type="email" name="email" onChange={onchange} required />
                  <div className={styles.label1}>Email Id</div>
                </div>
        
                <div className={styles.navcont1}>
                  <input type="password" name="password" onChange={onchange} required />
                  <div className={styles.label1}>Password</div>
                </div>
        
                <button className={styles.button}>Continue</button>
              </form>
    </div>
  )
}

export default AdminLogin