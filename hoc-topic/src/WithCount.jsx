import React from 'react'
import HOC from './HOC'

const WithCount = (props) => {
    let{state,handlechange}=props
    
  return (
    <div>
        <button onClick={handlechange}> click {state} Times</button>
    </div>
  )
}

export default HOC(WithCount)