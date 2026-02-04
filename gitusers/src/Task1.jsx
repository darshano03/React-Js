import React from 'react'
import data from'./data.json'
export const Task1 = () => {
    let openNewtab=()=>{

    }
  return (
    <>
    <div id='container'>
        {
            data.map((item)=>{
                return(
                    <div className="users">
                        <img src={item.avatar_url} alt=''/>
                        <h1>{item.login}</h1>
                        <a href={item.html_url}>data</a>
                    </div>
                )
            })
        }
    </div>
    </>
  )
}
