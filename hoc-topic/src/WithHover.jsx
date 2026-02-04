import React from 'react'
import HOC from './HOC'

const WithHover = (props) => {
    let {state, handlechange}=props
  return (
    <div>
        <h1 onMouseOver={handlechange}>Hover {state} Times</h1>
    </div>
  )
}

export default HOC(WithHover)