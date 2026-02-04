import axios from 'axios'
import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'

const Create = () => {
    let[fcourse,setfcourse]=useState({
        courseid:"",
        coursename:"",
        courseimage:"",
        startdate:"",
        courseduration:"",
        trainer:""
    })

    let change=(e)=>{
        setfcourse({...fcourse,[e.target.name]:e.target.value})
    }

    let submit=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:3000/courses',fcourse)
        .then((res)=>{
            setfcourse({
                courseid:"",
                coursename:"",
                courseimage:"",
                startdate:"",
                courseduration:"",
                trainer:"",
                rating:"",
                message:""
            })
            toast.success("Course added Successfully")
        })
    }
  return (
   <div className="container">
    <ToastContainer/>
    <form onSubmit={submit}>
    <input type='number' placeholder='Course Id'name='courseid' onChange={change}/>
    <input type='text' placeholder='Course Name' name='coursename' onChange={change}/>
    <input type='url' placeholder='Course Image'name='courseimage' onChange={change}/>
    <input type='date' placeholder='Starting Date'name='startdate' onChange={change}/>
    <input type='number' placeholder='Course Duration in months 'name='courseduration' onChange={change}/>
    <input type='text' placeholder='Trainer Name'name='trainer' onChange={change}/>
    <input type='number' placeholder='Rating' name='rating' onChange={change}/>
    <textarea typeof='text' placeholder='Message' name='message' onChange={change}/>
    <button>Submit</button>
    </form>
   </div>
  )
}

export default Create