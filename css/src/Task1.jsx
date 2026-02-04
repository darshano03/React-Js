import React from 'react'
import data from './user.json'
import s from'./file.module.css'
export const Task1 = () => {
  return (
    <>
    <h2>Git Hub</h2>
    <section className={s.maincontainer}>
      {
          data.map((item)=>{
            return(
                <aside className={s.childcontainer}>
                    <img src={item.avatar_url}/>
                    <h2>{item.login}</h2>
                </aside>
            )
        })
      }
    </section>
    </>
  )
}
