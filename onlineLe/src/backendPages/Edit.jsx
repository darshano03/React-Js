import React, { useState } from 'react'

const Edit = () => {
    let [form,updateform]=useState({
        courseid:"",
        coursename:"",
        courseimage:"",
        startdate:"",
        courseduration:"",
        trainer:""
    })

    
  return (
    <div className="container">
    <ToastContainer/>
    <form onSubmit={submit}>
    <input type='number' placeholder='Course Id'name='courseid' onChange={change} value={}/>
    <input type='text' placeholder='Course Name' name='coursename' onChange={change}/>
    <input type='url' placeholder='Course Image'name='courseimage' onChange={change}/>
    <input type='date' placeholder='Starting Date'name='startdate' onChange={change}/>
    <input type='number' placeholder='Course Duration in months 'name='courseduration' onChange={change}/>
    <input type='text' placeholder='Trainer Name'name='trainer' onChange={change}/>
    <button>Submit</button>
    </form>
    </div>
  )
}

export default Edit