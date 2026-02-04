import React, { useRef, useState } from 'react'

export const Task1 = () => {
    let num1ref=useRef()
    let num2ref=useRef()
   let [res,setRes]=useState("0")

   let add=(e)=>{
        e.preventDefault()
        setRes(num1ref.current.value*1+1*num2ref.current.value)
        
   }
   let sub=(e)=>{
        e.preventDefault()
        setRes(parseInt(num1ref.current.value)-parseInt(num2ref.current.value))
   }
   let mul=(e)=>{
        e.preventDefault()
        setRes(num1ref.current.value*num2ref.current.value)
   }
   let div=(e)=>{
        e.preventDefault()
        setRes(num1ref.current.value/num2ref.current.value)
   }
  return (
    <>
    <label htmlFor='num1'>Enter num 1</label>
    <input type='number'id='num1'ref={num1ref} placeholder='Enter the number 1'/><br/><br/>
    <label htmlFor='num2'>Enter num 2</label>
    <input type='number'id='num2'ref={num2ref} placeholder='Enter the number 2'/><br/><br/>
    <h1>the Result is {res}</h1>
    <button onClick={add}>Add</button>
    <button onClick={sub}>sub</button>
    <button onClick={mul}>Mul</button>
    <button onClick={div}>div</button>
    </>
  )
}
