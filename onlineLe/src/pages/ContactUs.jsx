import React, { useState } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
const ContactUs = () => {
  let [form,setform]=useState({
    username:"",
    phone:"",
    email:"",
    massage:""
  })

  let change=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
  }

  let submit=(e)=>{
    e.preventDefault()
    axios.post("http://localhost:3000/register",form)
              .then((res)=>{
                toast.success("We'll be in touch with you soon!")

                setform({
                  username:"",
                  phone:"",
                  email:"",
                  massage:""
                })
              })
  }
  return (
    <div className="Contactcontainer">
      <ToastContainer/>
      <div className="address">
        <h1>Request a Callback</h1>
        <h3>Find out more about how we can help your organization. Let us know your areas of interest so that we can serve you better.</h3>
        <br/>
        <h2>for a quick reponse dial</h2>
        <div><i class="fa-thin fa-mobile"></i></div><h4>Phone</h4><p>965867658</p>
        <i class="fa-thin fa-envelope"></i><h4>General Enquiry</h4><p>odarshan@gmail.com</p>
        <i class="fa-thin fa-location-dot"></i><h4>Our office</h4><p>324 2nd Floor, 23 cross ,Mysore karnatak 570002</p>
      </div>
      <form onSubmit={submit}>
        <h2>Please fill out the form </h2>
        <input type='text' name='username' placeholder='Full name' onChange={change} />
        <input type='email' name='email' placeholder='Email'onChange={change}/>
        <input type='tel' name='phone' placeholder='Phone no'/>
        <textarea typeof='text' name='massage' rows={6} cols={25} placeholder='Massage'onChange={change}/>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default ContactUs