import React from 'react'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

const Register = () => {
  let navigate = useNavigate()
  let [form,setform]=useState({
    usrename:"",
    phoneno:"",
    email:"",
    password:""
  })

  let change=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
  }


  let onSubmit=(e)=>{
    e.preventDefault()
    axios.post("http://localhost:3000/register",form)
    .then((res)=>{
       toast.success("Register Successfully")
      setTimeout(() => {
        navigate('/login')
      }, 4000);
      setform({
        usrename:"",
        phoneno:"",
        email:"",
        password:""
      })
    })
  }
  return (
    <div className="registercontainer">
       <ToastContainer/>
      <img id='img1'src='https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp' alt=''/>
      <form onSubmit={onSubmit}>
       
        {/* <fieldset> */}
        <h1>Sign up</h1>
          {/* <legend>Sign up</legend> */}
          {/* <label htmlFor='username'>Name :</label> */}
          <input type='text' name='username' placeholder='Full name' onChange={change}/>
          {/* <br/><br/> */}
          {/* <label htmlFor='phoneno'>Phone no : </label> */}
          <input type='tel' minLength={10} maxLength={10} name='phoneno' placeholder='Phone no'onChange={change}/>
          {/* <br/><br/> */}
          {/* <label htmlFor='email'>Email id :</label> */}
          <input type='email' name='email' placeholder='Email' onChange={change}/>
          {/* <br/><br/> */}
          {/* <label htmlFor='password'>Password : </label> */}
          <input type='password' name='password' placeholder='Password' onChange={change}/>
          {/* <br/> */}
          <button >Continue</button>
          
          <br/>

        {/* </fieldset> */}
      </form>
  </div>
  )
}

export default Register