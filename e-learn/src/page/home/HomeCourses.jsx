import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { homeCoures } from '../js/homeCoures'
import Swiper from 'swiper'
import Style from '../css/homeCourses.module.css'


const HomeCoures = () => {
    let[data,setdata]=useState([])
   
    useEffect(()=>{
      axios.get('http://localhost:8080/api/courses').then((res)=>{
       if (res.data.success) {
        setdata(res.data.t); 
      }
    })
    },[])
   useEffect(()=>{
    if(data.length){
        new Swiper('.swiper1',homeCoures)
    }
},[data])
  return (
    <div className="HCContainer">
        <div className="text">
            <h2>Learn essential career and life skills</h2>
            <p>E-learn helps you build in-demand skills fast and advance your career in a changing job market.</p>
        </div>

        <div className={`${Style.swiper1} swiper1` } style={{width:"70%"}}>
          <div className={`${Style.swiperWrapper1} swiper-wrapper`}>
            {
            data.map((item , index)=>(
               <div className={`${Style.swiperSlide1} swiper-slide`} style={{width:"300px"}} key={index}>
                   <img src={item.courseimage} alt=''/>
                    <div className={Style.cardsub}>
                        <p>by {item.trainer}</p>
                        <h1>{item.coursename}</h1>
                    </div>
               
               </div>         
            ))
        }
          <div className="swiper-pagination"></div>
          <div className="arrows">
                <div className="swiper-button-prev2"><i className="fa-solid fa-arrow-left"></i></div>
                <div className="swiper-button-next2"><i className="fa-solid fa-arrow-right"></i></div>
            </div>
        </div>
        </div>
    </div>
  )
}

export default HomeCoures