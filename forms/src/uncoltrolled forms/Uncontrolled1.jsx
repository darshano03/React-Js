import React, { useRef } from 'react'

export const Uncontrolled1 = () => {
    let usernameRef = useRef()
    let passwordRef = useRef()


    let handleSubmit=(e)=>{
        e.preventDefault()
        console.log(usernameRef.current.value)
        console.log(passwordRef.current.value)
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
           
            <button>Submit</button>
            <button>Cancel</button>
        </fieldset>
    </form>
    <p>
    
    </p>
    </>
  )
}
