import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { TestimonialSwiperConfig } from '../js/TestimonialSlickConfig'
import  Swiper  from 'swiper'
import Style from '../css/testimonial.module.css'


const Testimonial = () => {
    let [testo,setTesto]=useState([])
    useEffect(()=>{
        axios.get('http://localhost:8080/api/testimonials').then((res)=>{
            if(res.data.success){
                  setTesto(res.data.t)
            }
          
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
    <div className={`${Style.Swiper} swiper`} style={{width:"55%"}} >
        <div className={`${Style.swiperWrapper} swiper-wrapper`}>
            {
                testo.map((item,index)=>(
                    <div className={`${Style.swiperSlide} swiper-slide`} style={{width:"300px"}} key={index}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <span>{'⭐'.repeat(item.rating)} {item.rating}.0</span>
                        <p>{item.testimonial}</p>
                    </div>
                ))
            }
        </div>
        <div className={Style.arrows}>
          <div className={`${Style.swiperButtonPrev} swiper-button-prev`}><i className="fa-solid fa-arrow-left"></i></div>
          <div className={`${Style.swiperButtonNext} swiper-button-next`}><i className="fa-solid fa-arrow-right"></i></div>
    </div>
    </div>
    </div>
    </>    
  )
}

export default Testimonial