import React, { useRef, useState } from 'react'

export const Task2 = () => {
    let [res,setres]=useState(null)
    let usernameRef = useRef()
    let passwordRef = useRef()
    let Email_idRef = useRef()
    let phonenoref = useRef()
    let dateRef = useRef()


    let handleSubmit=(e)=>{
        e.preventDefault()
        setres( { username: usernameRef.current.value,
            email: Email_idRef.current.value,
            phone: phonenoref.current.value,
            dob: dateRef.current.value})
    }
  return (
    <>
    <form onSubmit={handleSubmit}>
        <fieldset>
            <legend>My form</legend>
            <label htmlFor='username'>Enter username</label>
            <input type='text' ref={usernameRef} id='username'placeholder='enter the name'/>
            <br/>
            <label htmlFor='password' >Enter password</label>
            <input type='password' ref={passwordRef} id='password' placeholder='enter the password'/>
              <br/>
            <label htmlFor='Email_id' >Enter Email</label>
            <input type='Email_id' ref={Email_idRef} id='Email_id' placeholder='enter the Email_id'/>  <br/>
            <label htmlFor='phone.no' >Enter phone no</label>
            <input type='phone.no' ref={phonenoref} id='phone.no' placeholder='enter the phone.no'/>  <br/>
            <label htmlFor='date' >Enter DOB</label>
            <input type='date' ref={dateRef} id='date' placeholder='enter the date'/>
            <br/><br/>
            
            <button>Submit</button>
            <button>Cancel</button>
        </fieldset>
    </form>
            {res && (                  
                <div id="a">
                    <h1>User details</h1>
                    <p>Name: {res.username}</p>
                    <p>Email: {res.email}</p>
                    <p>Phone: {res.phone}</p>
                    <p>DOB: {res.dob}</p>
                </div>
            )}
    </>
  )
}
