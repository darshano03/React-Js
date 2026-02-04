import axios from 'axios'
import React, { useEffect, useState } from 'react'
import styles from'./featuresc.module.css'
const FeaturedC = () => {
    let [category,setcategory]=useState([])
    
    useEffect(()=>{
        axios.get('http://localhost:3000/categories')
        .then((res)=>{
            setcategory(res.data)
        })
    },[])
  return (
    <div className={`${styles.featuresContainer}`}>
        <h6>Featured Categories</h6>
        <div className={`${styles.container}`}>
            {
                category.map((item,index)=>(
                   <div className={`${styles.f}`}>
                     <div className={`${styles.card}` } key={index}>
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