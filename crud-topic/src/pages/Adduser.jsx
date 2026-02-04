import React from 'react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Adduser = ({adduser}) => {
    let n = useNavigate()
    let[form,setform]=useState({
        username:"",
        phoneno:"",
        age:"",
        img:""
    })

    let change = (e)=>{
        e.preventDefault()
        setform({...form,[e.target.name]:e.target.value})
    }

    let submit=(e)=>{
        e.preventDefault()
        adduser(form)
        n('/')
    }

  return (
   <section>
    <form onSubmit={submit}>
        <fieldset>
            <label htmlFor='username'>User Name : </label>
            <input type='text' name='username' onChange={change} placeholder='Enter the name'/><br/><br/>
            <label htmlFor='phoneNo'>Phone Number : </label>
            <input type='tel' name='phoneno' onChange={change} placeholder='Enter the phone number'/><br/><br/>
            <label htmlFor='age'>Age : </label>
            <input type='number' name='age' onChange={change} placeholder='Enter the age'/><br/><br/>
            <label htmlFor='img'>Url img : </label>
            <input type='url' name='img' onChange={change} placeholder='Enter the image url'/>
            <br/><br/>
            <button>Add user</button>
        </fieldset>
    </form>
   </section>
  )
}

export default Adduser