import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Trainers = () => {
  let [trainer,Settrainer]=useState([])

  useEffect(()=>{
    axios.get('http://localhost:3000/Trainers').then((res)=>{
      Settrainer(res.data)
    })
  },[])
  return (
    <section className="tariner-mainContainer">
    
      <aside className="trainer-container">
        {
          trainer.map((trainer)=>{
            console.log(trainer);
            return(
              <article className="trainer-card">
                <img src={trainer.image} height={150} width={150} alt="" />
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