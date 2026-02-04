import React, { useContext } from 'react'
import UserContext from './userContext'

export const ComponentF = () => {
    let data=useContext(UserContext);
  return (
    <>
    <h1>i am ComponentF</h1>
    <h2> my name is {data}</h2>
    </>

  )
}
