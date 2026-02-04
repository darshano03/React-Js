import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'

const Login = () => {
  let [form,setform]=useState({
    email:"",
    password:""
  })
  let navigate=useNavigate()
  let onChange=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
  }


  let Submit=(e)=>{
    e.preventDefault()
    
    axios.get(`http://localhost:3000/register?email=${form.email}&password=${form.password}`)
    .then((res)=>{
      if(res.data.length >0){
           toast.success("login successfull")
          setTimeout(()=>{
            navigate('/')
          },3000)
          localStorage.setItem("userdata",JSON.stringify(res.data));
          localStorage.setItem("isLoggedIn","true")
          setform({
            email:"",
            password:""
          })
      }else{
        toast.error("invalid user Details")
      }
    })
   
  }
  return (

    <div className="registercontainer">
       <ToastContainer/>
      <img id='img1'src='https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp' alt=''/>
     
    <form onSubmit={Submit}>
         
        <h1>Log in to continue your learning journey</h1>
        {/* <label htmlFor='email'>Enter email or mobile number </label> */}
        <input type='text' name='email' placeholder=' Email Id or phone no' onChange={onChange}/><br/>
        {/* <label htmlFor='password'>Enter Password</label> */}
        <input type='password' name='password' placeholder='Enter Password' onChange={onChange}/>
        
        <button>Continue</button>
      
    </form>
    </div>
  )
}

export default Login