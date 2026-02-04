import React, { useState } from 'react'

export const Task5 = () => {
    let [gender,setgender]=useState(true)
    let changeData=()=>{
      setgender(prevState => (!prevState));
    }
  return (
    <>
    {
        (gender?<h1>Male</h1>:<h1>Female</h1>)
    }
    <button onClick={changeData}> changeGender</button>
    </>

  )
}
