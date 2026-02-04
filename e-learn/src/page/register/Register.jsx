import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'
import Style from '../css/form.module.css'

const Register = () => {
  let navigate = useNavigate()
  let [form,setform]=useState({
    username:"",
    phoneno:"",
    email:"",
    password:""
  })

  let change=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
  }


  let onSubmit=(e)=>{
    e.preventDefault()
    axios.post("http://localhost:8080/api/auth/register",form)
    .then((res)=>{
       toast.success("Register Successfully")
      setTimeout(() => {
        navigate('/login')
      }, 4000);
      setform({
        username:"",
        phoneno:"",
        email:"",
        password:""
      })
    }).catch((err)=>{
       toast.error(err.response.data.message || "Something went wrong");
    })
  }
  return (
    <div className="registercontainer">
       <ToastContainer/>
      <img id='img1'src='https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp' alt=''/>
    <form onSubmit={onSubmit} className={Style.form1}>
        <h1>Sign up</h1>
                        <div className={Style.navcont1}>
                          <input type='text' name='username'  onChange={change} required/>
                          <div className={Style.label1}>Full Name</div>
                      </div>
                        <div className={Style.navcont1}>
                          <input type='tel' minLength={10} maxLength={10} name='phoneno' required onChange={change}/>
                          <div className={Style.label1}>Phone no</div>
                      </div>
                        <div className={Style.navcont1}>
                          <input type='password' name='password' required onChange={change}/>
                          <div className={Style.label1}>Password</div>
                      </div>     
                        <div className={Style.navcont1}>
                          <input type='email' name='email' required onChange={change}/>
                          <div className={Style.label1}>Email Id</div>
                      </div> 
          <button >Continue</button>
          
          <br/>


      </form>
  </div>
  )
}

export default Register