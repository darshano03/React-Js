import React, { useState } from 'react'
import product from'./product.json'
 const Task6 = () => {
    let [data,setdata]=useState(product)
    let All=()=>{
        setdata(prevState=>(product));
    }
    let men=()=>{
        setdata(prevState=>(product.filter((f)=>f.category==="men's clothing")));
    }
    let accCat=(category)=>{
        if(category=="jewelery")
             setdata(prevState=>(product.filter((f)=>f.category===category)));
        else if(category=="electronics")
             setdata(prevState=>(product.filter((f)=>f.category===category)));
        else if(category=="women's clothing")
            setdata(prevState=>product.filter(f=>f.category==category))
    }
   return( 
            <>
            <section>
            <button onClick={All}>All</button>
            <button onClick={men}>Men's</button>
            <button onClick={()=>accCat("women's clothing")}>Women's</button>
            <button onClick={()=>accCat("electronics")}>Electronics</button>
            <button onClick={()=>accCat("jewelery")}>jewelery</button>
          </section>
         <div id='products'>
            {
            data.map(item=>{
            return(
           
              <aside>
            <img src={item.image} height={100} width={150}/>
            <h4>{item.title}</h4>
            <h4>{item.price}</h4>
              </aside>
         
          )
        })
            }
               </div>
            </>
         )
}

export default Task6