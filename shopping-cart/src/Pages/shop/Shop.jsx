import React, { useContext, useEffect, useState } from 'react'
import axios, {} from 'axios'

import Navbar from '../component/Navbar'
import { useCartContext } from '../cart/CartContext1';


const Shop = () => {
 const { addToCart } = useCartContext();
  let [product,setproduct]=useState([])
 

  useEffect(()=>{

    axios.get('http://localhost:3000/Products')
    .then((res)=>{
      setproduct(res.data)
    })
  },[])

  let filter =(category)=>{
      axios.get('http://localhost:3000/Products')
    .then((res)=>{
      if(category !="all"){
      setproduct(res.data.filter(p=>p.category === category))
      }else{
        setproduct(res.data)
      }
    })
  }

  return (
    <div className="productContainer">
      <div className="button">
              <button onClick={()=>filter("all")}>All</button>
              <button onClick={()=>filter("shirts")}>Shirts</button>
              <button onClick={()=>filter("shoes")}>Shoes</button>
              <button onClick={()=>filter("trousers")}>Trousers</button>
      </div>
      <div className="productcont">
        {
          product.map((item,index)=>(
            <div className="productcard" key={index}>
              <img src={item.image} alt=''/>
              <p>{item.title}</p>
              <h5>₹{item.price}</h5>
              <button onClick={()=>addToCart(item)}>Add to cart</button>
            </div>
          ))
        }
      </div>
      
    </div>
  )
}

export default Shop