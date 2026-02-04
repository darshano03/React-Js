
import React, { Component } from 'react'
import data from './data.json'


 const Task2 = () => {
 let random=data[Math.floor(Math.random()*data.length)]
            return(
                <>
                <h1>{random.title}</h1>
                <img src={random.img} height={100} width={150}></img>
                <h2>{random.data}</h2>
                </>

            )  
}

export default Task2