import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

const Products = () => {
    let navigate=useNavigate()
    let Createproduct=()=>{
        navigate('/createproduct')
    }
    let [product,setproduct]=useState([])
    useEffect(()=>{
        axios.get('http://localhost:3000/Products')
        .then((res)=>{
            setproduct(res.data)
        })
    },[])

    let handelDelete=(id)=>{
        axios.delete(`http://localhost:3000/Products/${id}`)
        .then((res)=>{
            toast.success("Deleted succussfully")
            window.location.reload()
        })
    }

    let handeledit=(id)=>{
      navigate(`/editproduct/${id}`)
    }
  return (
    <div className="productContainer">
        <div id="nvproduct" onClick={Createproduct}><h4>Create Product</h4></div>
      <div className="productcont" style={{marginTop:70}}>
        {
          product.map((item,index)=>(
            <div className="productcard" key={index}>
              <img src={item.image} alt=''/>
              <p>{item.title}</p>
              <h5>₹{item.price}</h5>
              <button id='delete' onClick={()=>handelDelete(item.id)}>delete</button>
              <button onClick={()=>handeledit(item.id)}>edit</button>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Products