import React from 'react'
import { StudentA } from './StudentA'
import { StudentB } from './StudentB'
import UserContext from './userContext'


export const QspidersComponent = () => {
    let course1 ={
        title:"java full stack",
        course:["java","css","react","js"],
        location:"Mysore",
        duration:6
    }
      let course2 ={
        title:"Python full stack",
        course:["python","css","react","js"],
        location:"Mysore",
        duration:6
    }
  return (
    <>
    <h1>QspidersComponent</h1>
    <UserContext.Provider value={course1}>
    <StudentA/>
    </UserContext.Provider>


     <UserContext.Provider value={course2}>
    <StudentB/>
    </UserContext.Provider>
    </>
  )
}
