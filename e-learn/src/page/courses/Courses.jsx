import React, { useEffect, useState } from 'react'
import axios from 'axios'

import CoursesSlider from './CoursesSlider'


const Courses = () => {
  let [courses,setcourses]=useState([])

  useEffect(()=>{
    axios.get('http://localhost:8080/api/courses').then((res)=>{
       if (res.data.success) {
        setcourses(res.data.t); 
      }
    })
  },[])

 

  return (
    <div className="maincontainer">
      <CoursesSlider/>
      <h1 >Trending courses</h1>
      <div className="courseContainer">
      {
        courses.map((item)=>(
          <div className="courseCard"  key={item.id}>
            <img src={item.courseimage} alt=''/>
             <h3>{item.coursename}</h3>
             <span>⭐ {item.rating}</span> <span>{item.courseduration} m</span><span>{item.startdate}</span>
             <p>{item.trainer}</p>
             <div className="messaged">
              <p id='message'>{item.message}</p>
             </div>
          </div>
        ))
      }
    </div>
    </div>
  
  )
}

export default Courses