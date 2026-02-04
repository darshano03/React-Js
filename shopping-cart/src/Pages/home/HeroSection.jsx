import React, { useEffect, useState } from 'react'
import axios from 'axios'
import styles from'./heroSection.module.css'
import Swiper, {} from 'swiper'
import { Autoplay, Pagination } from 'swiper/modules'

const HeroSection = () => {
  let [image,setimage]=useState([])

  useEffect(()=>{
    axios.get('http://localhost:3000/HeroImage')
    .then((res)=>{
      setimage(res.data)
    })
  },[])

  useEffect(()=>{
    new Swiper('.swiper',{
        modules: [Autoplay, Pagination],
        loop:true,
        slidesPerView: 3,
        speed: 3000,
        autoplay: {
        delay: 2500,
        disableOnInteraction: false,
        waitForTransition:true,
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        breakpoints:{
          0: {
        slidesPerView: 1,
      },
      320: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 3,
      },
        }

    })
  },[image])

 return (
    <div className={`${styles.herocontainer} swiper`}>
      <div className={`${styles.maincontainer} swiper-wrapper`}>
        {image.map((item, index) => (
          <div className={`${styles.image} swiper-slide`} key={index} >
            <img src={item.url} alt="" />
          </div>
        ))}
      </div>
       <div className="swiper-pagination"></div>
    </div>
  )
}

export default HeroSection