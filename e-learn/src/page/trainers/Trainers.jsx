import axios from 'axios'
import React, { useEffect, useState } from 'react'


const Trainers = () => {
  let [trainer,Settrainer]=useState([])

  useEffect(()=>{
    axios.get('http://localhost:8080/api/trainers').then((res)=>{
      if(res.data.success){
        Settrainer(res.data.t)
      }
      
    })
  },[])
  return (
    <section className="tariner-mainContainer">
      <h1>Trainers</h1>
      <aside className="trainer-container">
        {
          trainer.map((trainer,index)=>{
            return(
              <article className="trainer-card" key={index}>
                <img src={trainer.image} alt="" />
                <h2>{trainer.trainerName}</h2>
                <p>Experience: {trainer.experience}</p>
                <p>Subject :{trainer.subject}</p>
              </article>
            )
          })
        }
      </aside>
    </section>
  )
}

export default Trainers