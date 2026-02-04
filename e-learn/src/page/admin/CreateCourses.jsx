import axios from 'axios'
import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import Style from '../css/form.module.css'
import { useNavigate } from 'react-router-dom'


const CreateCourses = () => {
    let[fcourse,setfcourse]=useState({
        courseid:"",
        coursename:"",
        courseimage:"",
        startdate:"",
        courseduration:"",
        trainer:"",
        rating:"",
        message:""
    })

    let navigate = useNavigate()

    let change=(e)=>{
        setfcourse({...fcourse,[e.target.name]:e.target.value})
    }

    let submit=(e)=>{
        e.preventDefault()
        axios.post('http://localhost:8080/api/courses',fcourse)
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
            if(res.data.success){
              toast.success(res.data.message)
              navigate('/viewcourses')

            }
            
        })
    }

       let ViewCourses=()=>{
          navigate('/viewcourses')
       }
  return (
   <div className="createcontainer">
    <button id='viewCourse' onClick={ViewCourses}>View Courses</button>
    <ToastContainer/>
    <form className={Style.form1} onSubmit={submit} >
  <h2>Course Details</h2>

  <div className={Style.navcont1}>
    <input type="number"  name="courseid" onChange={change} required  />
    <div className={Style.label1}>Course Id</div>
  </div>

  <div className={Style.navcont1}>
    <input type="text"  name="coursename" onChange={change} required />
    <div className={Style.label1}>Course Name</div>
  </div>

  <div className={Style.navcont1}>
    <input type="url"    name="courseimage" onChange={change} required />
    <div className={Style.label1}>Course Image</div>
  </div>

  <div className={Style.navcont1}>
    <input type="date"   name="startdate"  onChange={change}  required />
    <div className={Style.label1}>Starting Date</div>
  </div>

  <div className={Style.navcont1}>
    <input type="number"  name="courseduration"  onChange={change} required/>
    <div className={Style.label1}>Course Duration</div>
  </div>

  <div className={Style.navcont1}>
    <input type="text"   name="trainer" onChange={change} required  />
    <div className={Style.label1}>Trainer Name</div>
  </div>

  <div className={Style.navcont1}>
    <input type="number"  name="rating" onChange={change}  required   />
    <div className={Style.label1}>Rating</div>
  </div>

    <textarea   name="message"  onChange={change} placeholder='Message'  required  />

  <button type="submit">Submit</button>
    </form>

   </div>
  )
}

export default CreateCourses

