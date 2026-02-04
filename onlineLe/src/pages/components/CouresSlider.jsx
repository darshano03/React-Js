import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Slider from "react-slick";


const CoursesSlider = () => {
  const [img, setImg] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/courses')
      .then((res) => setImg(res.data))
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
    <div className="SliderContainer">
        <div className="carousel">
            <Slider {...settings}>
        {img.map((item,index) => (
          <div key={index} id="card">
            <img src={item.courseimage} alt={`Slide ${index+1}`} width={"100%"} height={"400px"} />
            <div id="cardOverlay">
               
                     <h2>{item.coursename}</h2>
                <p> by {item.trainer}</p>
                <span id='message'>{item.message}</span>
            </div>
          </div>
        ))}
      </Slider>
        </div>

    </div>
  );
};

export default CoursesSlider;
