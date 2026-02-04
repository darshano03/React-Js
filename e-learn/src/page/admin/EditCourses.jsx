import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify';
import Style from '../css/form.module.css'
import ViewCourses from './ViewCourses';

const EditCourses = () => {
  let [edit , setEdite]=useState({
       courseid:"",
        coursename:"",
        courseimage:"",
        startdate:"",
        courseduration:"",
        trainer:"",
        rating:"",
        message:""
  })

  let navigate=useNavigate()
  let {id} = useParams();

     useEffect(() => {
        axios.get(`http://localhost:8080/api/courses/${id}`)
            .then((res) => {
              if(res.data.success){
                setEdite(res.data.t)
              }
            })
    }, [id])

    let change = (e)=>{
      setEdite({...edit,[e.target.name]: e.target.value})
    }

    let submit=(e)=>{
      e.preventDefault()

      axios.put(`http://localhost:8080/api/courses/${id}`,edit)
      .then((res)=>{
        if(res.data.success){
          toast.success(res.data.message)
           setTimeout(() => {
         navigate('/viewcourses')
      }, 2000);
        }
      })
    }

    let ViewCourses=()=>{
      navigate('/viewcourses')
    }
  return (
      <div className="editeContainer">
           <button id='viewCourse' onClick={ViewCourses}>View Courses</button>
           <ToastContainer/>
           <form className={Style.form1} onSubmit={submit} >
      <h2>Course Details</h2>
    
      <div className={Style.navcont1}>
        <input type="number"  name="courseid" onChange={change} value={edit.courseid}   />
        <div className={Style.label1}>Course Id</div>
      </div>
    
      <div className={Style.navcont1}>
        <input type="text"  name="coursename" onChange={change} value={edit.coursename}  />
        <div className={Style.label1}>Course Name</div>
      </div>
    
      <div className={Style.navcont1}>
        <input type="url"    name="courseimage" onChange={change}  value={edit.courseimage} />
        <div className={Style.label1}>Course Image</div>
      </div>
    
      <div className={Style.navcont1}>
        <input type="date"   name="startdate"  onChange={change} value={edit.startdate}  />
        <div className={Style.label1}>Starting Date</div>
      </div>
    
      <div className={Style.navcont1}>
        <input type="number"  name="courseduration"  onChange={change} value={edit.courseduration} />
        <div className={Style.label1}>Course Duration</div>
      </div>
    
      <div className={Style.navcont1}>
        <input type="text"   name="trainer" onChange={change} value={edit.trainer} />
        <div className={Style.label1}>Trainer Name</div>
      </div>
    
      <div className={Style.navcont1}>
        <input type="number"  name="rating" onChange={change} value={edit.rating}   />
        <div className={Style.label1}>Rating</div>
      </div>
    

        <textarea   name="message"  onChange={change} placeholder='Message' value={edit.message} />

    
      <button >Submit</button>
    </form>
      </div>
    
  )
}

export default EditCourses