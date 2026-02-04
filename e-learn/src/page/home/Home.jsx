import React from 'react'
import Testimonial from '../components/Testimonial'
import HomeCoures from './HomeCourses'
import CoursesSlider from '../courses/CoursesSlider'

const Home = () => {
  return (
    <>
    <CoursesSlider/>
    <HomeCoures/>
    <Testimonial/>
    </>
  )
}

export default Home