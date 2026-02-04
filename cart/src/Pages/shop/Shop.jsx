import React, { useEffect, useState } from 'react'
import axios, {} from 'axios'
const Shop = () => {
  let [product,setproduct]=useState([])

  useEffect(()=>{
    axios.get('http://localhost:3000/Products')
    .then((res)=>{
      setproduct(res.data)
    })
  },[])

  return (
    <div className="productContainer">
      <div className="productcont">
        {
          product.map((item,index)=>(
            <div className="productcard" key={index}>
              <img src={item.image} alt=''/>
              <p>{item.title}</p>
              <h5>{item.price}</h5>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Shop