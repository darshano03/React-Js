import React from 'react'
import { useContext } from 'react'
import UserContext from './userContext'

export const StudentA1 = () => {
    let data = useContext(UserContext)
  return (
    <>
    <h1>StudentA1</h1>
    <h3>Course name : {data.title}</h3>
    <h3>Course content </h3>
    <ol>
        {
            data.course.map((item)=>
            {
                return(
                    <li>{item}</li>
                )
            })
        }
    </ol>
    <h3>location : {data.location}</h3>
    <h3>Duration : {data.duration}</h3>
    </>
  )
}
