import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import Style from '../css/form.module.css'

const Login = () => {
  let [form,setform]=useState({
    email:"",
    password:""
  })
  let navigate=useNavigate()
  let change=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
  }


  let Submit=(e)=>{
    e.preventDefault()
        let loginDetails={
      email: form.email,
      password: form.password
    }
    // axios.get(`http://localhost:3000/register?email=${form.email}&password=${form.password}`)
    
    axios.post("http://localhost:8080/api/auth/login",loginDetails)
    .then((res)=>{
      if(res.data.success){
           toast.success(res.data.message)
          setTimeout(()=>{
            navigate('/')
          },3000)
          localStorage.setItem("userdata",JSON.stringify(res.data.t));
          localStorage.setItem("isLoggedIn","true")
          localStorage.setItem('token',res.data.t)
          localStorage.setItem('role',user)

          setform({
            email:"",
            password:""
          })
      }
    }).catch((err)=>{
      toast.error(err.response.data.message)
    })
   
  }
  return (

    <div className="registercontainer">
       <ToastContainer/>
      <img id='img1'src='https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp' alt=''/>
     
    <form onSubmit={Submit} className={Style.form1}>
         
        <h1>Log in to continue your learning journey</h1>
                       <div className={Style.navcont1} >
                          <input type='email' name='email' required onChange={change}/>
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

export default Login