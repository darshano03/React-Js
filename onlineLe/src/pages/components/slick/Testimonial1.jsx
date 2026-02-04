import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { TestimonialSwiperConfig } from './TestimonialSlickConfig'
import  Swiper  from 'swiper'


const Testimonial1 = () => {
    let [testo,setTesto]=useState([])
    useEffect(()=>{
        axios.get('http://localhost:3000/testimonials').then((res)=>{
            setTesto(res.data)
        }).catch((error)=>{
            console.log(error+"Cant featch data");
        })
        
    },[])

useEffect(()=>{
    if(testo.length){
        new Swiper('.swiper',TestimonialSwiperConfig)
    }
},[testo])

  return (
    <>
    <div className="testimonailContent">
        <div className='title'>
            <h1>What Customers Say</h1>
             <p>We place huge value on strong relationships and have seen the benefit they
                bring to our business. Customer feedback is vital in helping us to get it right.</p>
        </div>  
    <div className=" swiper" style={{width:"70%"}}>
        <div className="swiper-wrapper ">
            {
                testo.map((item,index)=>(
                    <div className="swiper-slide " style={{width:"300px"}}key={index}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <span>{'⭐'.repeat(item.rating)} {item.rating}.0</span>
                        <p>{item.testimonial}</p>
                    </div>
                ))
            }
        </div>
        <div className="arrows">
          <div className="swiper-button-prev1"><i className="fa-solid fa-arrow-left"></i></div>
          <div className="swiper-button-next1"><i className="fa-solid fa-arrow-right"></i></div>
    </div>
    </div>
    </div>
    </>    
  )
}

export default Testimonial1