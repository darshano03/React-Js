import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Slider from "react-slick";
import Style from '../css/coursesSlider.module.css'

const CoursesSlider = () => {
  const [img, setImg] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/courses')
      .then((res) => {
             if (res.data.success) {
              console.log(res.data.t);
              
            setImg(res.data.t);
      }
      }
    )
      .catch((err) => console.error("Failed to fetch courses:", err));
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    arrows: true,
  };

  return (
    <div className={Style.SliderContainer1}>
        <div className={Style.carousel1}>
            <Slider {...settings}>
        {img.map((item,index) => (
         
         <div key={index} className={Style.card1}>
            <img src={item.courseimage} alt={`Slide ${index+1}`} width={"100%"} height={"400px"} />
            <div className={Style.cardOverlay1}>
                <h3>{item.coursename}</h3>
                <p> by {item.trainer}</p>
                <span className={Style.message}>{item.message}</span>
            </div>
          </div>
        ))}
      </Slider>
        </div>

    </div>
  );
};

export default CoursesSlider;
