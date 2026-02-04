import React, { useContext } from 'react'
import data1 from './context'
export const Sumanth = () => {
    let data = useContext(data1)
  return (
    <>
    <h1>Sumanth</h1>
    <p>Hospital Name : {data.hospitalName}</p>
    <p>Emergency no : {data.emergencynumber}</p>
    <p>Departments</p>
    <p>
        {
            data.department.map((item)=>{
                return (
                    <span>{item} </span>
                )
            })
        }
    </p>
    </>
  )
}
