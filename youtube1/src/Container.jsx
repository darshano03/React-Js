import React, { useState } from 'react'
import data from'./videosData.json'

export const Container = () => {
    let [vid,setvid]=useState("https://www.youtube.com/embed/3KXZduvOfDo?si=zrxMW54zuyT-dEfC")
    let chvid=(vidLink)=>{
               setvid(vidLink)
    }
  return (
    <>
    <div className="mid">
        <>
         <div className="video">
            <iframe  src={vid} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
         </div>
        </> 
        <div className="side">
                {
                    data.map((item)=>{
                        return(
                        <aside onClick={()=>chvid(item.vidLink)}>
                             <img src={item.img} alt=''/>
                             <p>{item.title}</p>
                        </aside>
                        )
                    })
                }
        </div>
    </div>
    </>
  )
}
