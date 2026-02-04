import React, { useState } from 'react'
import Style from './contactus.module.css'
import { ToastContainer } from 'react-toastify'
const Contactus = () => {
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
    axios.post("http://localhost:3000/contacts",form)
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
    <div className={Style.Contactcontainer}>
      <ToastContainer/>
      <div className={Style.address}>
        <h1>Request a Callback</h1>
        <h3>Find out more about how we can help your organization. Let us know your areas of interest so that we can serve you better.</h3>
        <br/>
        <h2>for a quick reponse dial</h2>
        <div><i className="fa-thin fa-mobile"></i></div><h4>Phone</h4><p>965867658</p>
        <i className="fa-thin fa-envelope"></i><h4>General Enquiry</h4><p>odarshan@gmail.com</p>
        <i className="fa-thin fa-location-dot"></i><h4>Our office</h4><p>324 2nd Floor, 23 cross ,Mysore karnatak 570002</p>
      </div>
    <form onSubmit={submit} className={Style.form2} >
        <h2>Please fill out the form </h2>
                                <div className={Style.navcont2}>
                                  <input type='text' name='username'  onChange={change} required/>
                                  <div className={Style.label2}>Full Name</div>
                              </div>
                                <div className={Style.navcont2}>
                                  <input type='tel' minLength={10} maxLength={10} name='phoneno' required onChange={change}/>
                                  <div className={Style.label2}>Phone no</div>
                              </div>     
                                <div className={Style.navcont2}>
                                  <input type='email' name='email' required onChange={change}/>
                                  <div className={Style.label2}>Email Id</div>
                              </div> 
        <textarea typeof='text' name='massage' rows={6} cols={25} placeholder='Massage'onChange={change}/>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default Contactus