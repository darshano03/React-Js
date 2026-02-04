import React from "react";
import data from './product.json'
const Task5 =()=>{
    return(
        data.map(item=>{
          return(
            <div id='products'>
              <aside>
                <img src={item.image} height={100} width={150}/>
            <h4>{item.title}</h4>
            <h4>{item.price}</h4>
              </aside>
            </div>
          )
        }
        )
    )
}

export default Task5