import React, { useEffect, useState } from 'react'
import Testimonial1 from './components/slick/Testimonial1'
import axios from 'axios'
import CouresSlider from './components/CouresSlider'

const Courses = () => {
  let [courses,setcourses]=useState([])

  useEffect(()=>{
    axios.get('http://localhost:3000/courses').then((res)=>{
      setcourses(res.data)
    })
  },[])

  return (
    <>
      <CouresSlider/>
      <h1 style={{margin:20}}>Trending courses</h1>
      <div className="courseContainer">
      {
        courses.map((item)=>(
          <div className="courseCard"  key={item.id}>
            <img src={item.courseimage} alt=''/>
             <h3>{item.coursename}</h3>
             <span>⭐ {item.rating}</span> <span>{item.courseduration} m</span><span>{item.startdate}</span>
             <p>{item.trainer}</p>
             <p id='message'>{item.message}</p>
          </div>
        ))
      }
    </div>
    </>
  
  )
}

export default Courses