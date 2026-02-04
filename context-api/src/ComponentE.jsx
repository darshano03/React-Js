import React, { useContext } from 'react'
import { ComponentF } from './ComponentF'
import UserContext from './userContext'

export const ComponentE = () => {
    let data = useContext(UserContext)
  return (
    <>
    <h1> i am ComponentE</h1>
    
    <ComponentF/>
    </>
  )
}
