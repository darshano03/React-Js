import React from "react";
import data from './product.json'

const Task6 =()=>{
    let item=data[Math.floor(Math.random()*data.length)]
          return(
            <div id='products'>
              <aside>
                <img src={item.image} height={100} width={150}/>
                <h1>{item.title}</h1>
                <h1>{item.price}</h1>
              </aside>
            </div>
          )
    
    
}

export default Task6