import React, { useState } from "react"
let Task3 =()=>{
    let [skill,setskill]=useState(
        {
            title:"python full stack ",
            skill:["Core python" , "panda","numpay","Django","css","js","html"]
        }
    )
    let changeData=()=>{
        setskill({
            title:"Java full stack ",
            skill:["Core Java" , "J2EE","React","Programming","css","js","html"]
        })
    }
    return(
        <>
        <h1>Title : {skill.title} </h1>
        <ol>
            {
                skill.skill.map((item)=>{
                    return(
                        <li>{item}</li>
                    )
                })
            }
        </ol>
        <button onClick={changeData}> Java Full Stack</button>
        </>
    )
}

export default Task3