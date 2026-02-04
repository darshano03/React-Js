import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import styles from './register.module.css';
import axios from 'axios';
import { useNavigate } from 'react-router';

const Register = () => {
  let navigate = useNavigate()

  let[register,setregister]=useState({
    username:"",
    phoneno:"",
    password:"",
    email:""
  })

  const onSubmit = (e) => {
    e.preventDefault();
    axios.post('http://localhost:3000/register',register)
    .then((res)=>{
      setregister({
        username:"",
        phoneno:"",
        password:"",
        email:""
      })
      toast.success("Register Successfully")
      setTimeout(()=>{
        navigate('/')
      },3000)

    })
  };

  let onchange = (e) => {
    setregister({...register,[e.target.name]:e.target.value})
  };

  return (
    <div className={styles.registercontainer}>
      <ToastContainer />
      <img  className={styles.img1}  src="https://frontends.udemycdn.com/components/auth/desktop-illustration-step-2-x2.webp" alt=""
      />
      <form onSubmit={onSubmit} className={styles.form1}>
        <h1>Sign up</h1>

        <div className={styles.navcont1}>
          <input type="text" name="username" onChange={onchange} required />
          <div className={styles.label1}>Full Name</div>
        </div>

        <div className={styles.navcont1}>
          <input type="tel" minLength={10} maxLength={10} name="phoneno" onChange={onchange}  required/>
          <div className={styles.label1}>Phone no</div>
        </div>

        <div className={styles.navcont1}>
          <input type="password" name="password" onChange={onchange} required />
          <div className={styles.label1}>Password</div>
        </div>

        <div className={styles.navcont1}>
          <input type="email" name="email" onChange={onchange} required />
          <div className={styles.label1}>Email Id</div>
        </div>

        <button className={styles.button}>Continue</button>
      </form>
    </div>
  );
};

export default Register;
