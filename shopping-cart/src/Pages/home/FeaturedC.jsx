import axios from 'axios'
import React, { useEffect, useState } from 'react'
import styles from'./featuresc.module.css'
import { useNavigate, useParams } from 'react-router'

const FeaturedC = () => {
    let [category,setcategory]=useState([])
    let navigate = useNavigate()
    useEffect(()=>{
        axios.get('http://localhost:3000/categories')
        .then((res)=>{
            setcategory(res.data)
        })
    },[])
    let onClick=()=>{
        navigate('/shop')
    }
  return (
    <div className={`${styles.featuresContainer}`}>
        <h6>Featured Categories</h6>
        <div className={`${styles.container}`} onClick={onClick}>
            {
                category.map((item,index)=>(
                   <div className={`${styles.f}` } key={index}>
                     <div className={`${styles.card}` } >
                        <img src={item.url} alt='image'/>
                        <div className={`${styles.text}`}><p>{item.text}</p></div>
                    </div>
                   </div>
                ))
            }
        </div>
    </div>
  )
}

export default FeaturedC