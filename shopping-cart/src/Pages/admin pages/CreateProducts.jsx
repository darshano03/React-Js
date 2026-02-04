import React, { useState } from 'react'
import styles from '../register/register.module.css'
import { toast, ToastContainer } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router'


const CreateProducts = () => {
    let navigate = useNavigate()
    let viewproduct=()=>{
        navigate('/product')
    }
    let[product,setproduct]=useState({
        title:"",
        price:"",
        image:"",
        category:""
    })

    let onchange=(e)=>{
        setproduct({...product,[e.target.name]:e.target.value})
    }
    let onSubmit=(e)=>{
        e.preventDefault();
        axios.post("http://localhost:3000/Products",product)
        .then((res)=>{
            toast.success("New product created successfully")
            setproduct({
                title:"",
                price:"",
                image:"",
                category:""
            })
        })
    }
  return (
    <div className='registercontainer'>
        <div id="nvproduct" onClick={viewproduct}><h4>View Product</h4></div>
      <ToastContainer />
    <form onSubmit={onSubmit} className={styles.form1}>
        <h1>Create new Product</h1>

        <div className={styles.navcont1}>
          <input type="text" name="title" onChange={onchange} required />
          <div className={styles.label1}>Product title</div>
        </div>
        <div className={styles.navcont1}>
          <input type="number"  name="price" onChange={onchange}  required/>
          <div className={styles.label1}>Product Price</div>
        </div>

        <div className={styles.navcont1}>
          <input type="url" name="image" onChange={onchange} required />
          <div className={styles.label1}>Image url</div>
        </div>

        <div className={styles.navcont1}>
          {/* <input type="text" name="category" onChange={onchange} required /> */}
          <select name='category' onChange={onchange}  required >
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

export default CreateProducts