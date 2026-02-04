import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'


const ViewCourses = () => {
  let [data,setdata]=useState([])
  let navigate = useNavigate()
  useEffect(()=>{
    axios.get('http://localhost:8080/api/courses')
    .then((res)=>{
      setdata(res.data.t)
    })
  },[])

   let CreateCourse =()=>{
    navigate('/createcourses')
  }

  let deletecourse =(id)=>{
    axios.delete(`http://localhost:8080/api/courses/${id}`)
    .then((res)=>{
      if(res.data.success)
      toast.success("Course Deleted Successfully")
      setInterval(()=>{
        navigate(0);
      },2000)
    })
  }
   let editcourse=((id)=>{
      navigate(`/editcourses/${id}`)
    })

  return (
    <div className="viewCoursesContainer">
      <ToastContainer/>
      <button id='createCourse' onClick={CreateCourse}>Create Course</button>
      <div className="viewCourses">
        {
          data.map((item)=>(
            <div className="courseCard"  key={item.id}>
            <img src={item.courseimage} alt=''/>
             <h3>{item.coursename}</h3>
             <span>⭐ {item.rating}</span> <span>{item.courseduration} m</span><span>{item.startdate}</span>
             <p>{item.trainer}</p>
             <div className="messaged">
             <p id='message'>{item.message}</p>
             </div>
             <button id='editcourse' onClick={()=> editcourse(item.id)}>Edit</button>
             <button id='deletecourse' onClick={() => deletecourse(item.id)}>Delete</button>
          </div>
          ))
        }
      </div>
    </div>
  )
}

export default ViewCourses