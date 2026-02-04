import React, { useRef, useState } from 'react'
import styles from'./loginpop.module.css'
import axios, {} from 'axios'
import { Navigate, useNavigate } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'

const Loginpop = ({onClose}) => {
    let popref=useRef();
    let navigate = useNavigate()
    let closepop = (e)=>{
        if(popref.current == e.target){
            handleClose()
        }
    }
    let handleClose=()=>{
      onClose()
      navigate('/')
    }
    let [forms,setforms]=useState({
      "email":"",
      "password":""
    })

    let onchange=(e)=>{
      setforms({...forms,[e.target.name]:e.target.value})
    }

    let handleSubmit=(e)=>{
      e.preventDefault();
      axios.get(`http://localhost:3000/register?email=${forms.email}&&password=${forms.password}`)
      .then((res)=>{
        if(res.data.length>0){
          toast.success("login successfully")
          setTimeout(() => {
            onClose();
            window.location.reload()
          }, 3000);
          localStorage.setItem("userdata",JSON.stringify(res.data))
          localStorage.setItem("LoggedIn","true")
          localStorage.setItem("token",res.data)
          localStorage.setItem("role","user")
        }else toast.error("Invalid details")
      })
    }


  return (
    <div className={styles.popupcontainer} >
      <ToastContainer/>
         <div className={styles.overlay} onClick={closepop} ref={popref}></div>
         <div id={styles.closebutton} onClick={handleClose}><i className="fa-regular fa-circle-xmark"></i></div>
         <div className={styles.popupContant}>
           <div className={styles.pContainer}>
 
             <img src='https://cdn.shopify.com/s/files/1/0420/7073/7058/files/login.jpg?v=1737548884&quality=80' alt=''/>

             <form onSubmit={handleSubmit}>
             <h6>Login</h6>
             <p>Unlock coupons,profile and much more</p>
                <div className={styles.inputcontainer}>
               <input type='email' name='email' required onChange={onchange}/>
               <div className={styles.label}>Email</div>
             </div>

                <div className={styles.inputcontainer}>
               <input type='password'  name='password'required onChange={onchange}/>
               <div className={styles.label}>Password</div>
             </div>
             <button id={styles.button}>Continue</button>
             </form>
           </div>
         </div>
       </div>
  )
}

export default Loginpop