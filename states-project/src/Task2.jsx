import React, { useState } from "react"
let Task2 =()=>{
    let[name,setname]=useState("Darshan")

   let fname=()=>{
        setname("Darshan Omprakask")
    }
    return(
        <>
        <h1>My name is {name}</h1>
        <button onClick={fname}>fullname</button>
        </>
    )
}
export default Task2