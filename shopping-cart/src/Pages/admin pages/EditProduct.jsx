import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import styles from '../register/register.module.css'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router'


const EditProduct = () => {
  let [product,setproduct]=useState({
        title:"",
        price:"",
        image:"",
        category:""
  })
  let {id}=useParams()
  let navigate=useNavigate()
  useEffect(()=>{
    axios.get(`http://localhost:3000/Products/${id}`)
    .then((res)=>{
      setproduct(res.data)
    })
  },[id])

  let onchange=(e)=>{
    setproduct({...product,[e.target.name]:e.target.value})
  }

  let onSubmit=(e)=>{
      e.preventDefault()
    axios.put(`http://localhost:3000/Products/${id}`,product)
    .then((res)=>{
      toast.success("product successfully edited")
      setTimeout(() => {
        navigate('/product')
      }, 2000);
    })
    .catch(() => {
    toast.error("Failed to edit product")
  })
  }
  const viewproduct = () => {
  navigate('/product')
}


  return (
    <div className='registercontainer'>
        <div id="nvproduct" onClick={viewproduct}><h4>View Product</h4></div>
      <ToastContainer />
    <form onSubmit={onSubmit} className={styles.form1} >
        <h1>Edit Product</h1>

        <div className={styles.navcont1}>
          <input type="text" name="title" onChange={onchange} required value={product.title} />
          <div className={styles.label1}>Product title</div>
        </div>
        <div className={styles.navcont1}>
          <input type="number"  name="price" onChange={onchange}  required value={product.price}/>
          <div className={styles.label1}>Product Price</div>
        </div>

        <div className={styles.navcont1}>
          <input type="url" name="image" onChange={onchange} required value={product.image}/>
          <div className={styles.label1}>Image url</div>
        </div>

        <div className={styles.navcont1}>
          {/* <input type="text" name="category" onChange={onchange} required /> */}
          <select name='category' onChange={onchange}  required value={product.category}>
            <option value="trousers">Trousers</option>
            <option value="shirts">Shirts</option>
            <option value="shoes" >Shoes</option>
            </select>
          <div className={styles.label1}>Category</div>
        </div>

        <button className={styles.button}>Continue</button>
      </form>
    </div>
  )
}

export default EditProduct