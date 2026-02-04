import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { hccard } from './hccard'
import Swiper from 'swiper'


const HomeCoures = () => {
    let[data,setdata]=useState([])
   
    useEffect(()=>{
        axios.get('http://localhost:3000/courses').then((res)=>{
            setdata(res.data)
        })
    },[])
    useEffect(()=>{
    if(data.length){
        new Swiper('.swiper',hccard)
    }
},[data])
  return (
    <div className="HCContainer">
        <div className="text">
            <h2>Learn essential career and life skills</h2>
            <p>E-learn helps you build in-demand skills fast and advance your career in a changing job market.</p>
        </div>

        <div className="swiper" >
            <div className="Hcoures swiper-wrapper">
            {
            data.map((item , index)=>(
           
                 <div className="HCcard swiper-slide" key={index}>
                   <img src={item.courseimage} alt=''/>
                    <div id='cardsub'>
                        <p>by {item.trainer}</p>
                        <h1>{item.coursename}</h1>
                    </div>
               
               </div>         
            ))
        }
          <div className="arrows">
                <div className="swiper-button-prev1"><i className="fa-solid fa-arrow-left"></i></div>
                <div className="swiper-button-next1"><i className="fa-solid fa-arrow-right"></i></div>
            </div>
        </div>
        </div>
    </div>
  )
}

export default HomeCoures