import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router';
import styles from '../register/register.module.css'
const Login = () => {
  let navigate=useNavigate()
  let [form,setform]=useState({
    email:"",
    password:""
  })
  let onchange=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
  }
  let onSubmit=(e)=>{
    axios.get(`http://localhost:3000/register?email=${form.email}&&password=${form.password}`)
    .then((res)=>{
      if(res.data.length>0){
                toast.success("login successfully")
                setTimeout(() => {
                  navigate('/')
                }, 3000);
                localStorage.setItem("userdata",JSON.stringify(res.data))
                localStorage.setItem("LoggedIn","true")
                localStorage.setItem("token",res.data)
                localStorage.setItem("role".user)
              }else toast.error("Invalid details")
    })
  }
  return (
     <div className={styles.registercontainer}>
      <ToastContainer />
      <img  className={styles.img1}  src="https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp" alt=""
      />
      <form onSubmit={onSubmit} className={styles.form1}>
        <h1>Login</h1>
       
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

export default Login