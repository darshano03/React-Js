import React, { useReducer } from 'react'

const ReduceComp = () => {
  
    let reducer =(state,action)=>{
        console.log(state,action);
        if(action.type === "INCREMENT"){
            return state+1
        }
         if(action.type === "DECREMENT"){
            return state-1
        }
        
    }

    let [count,dispatch]=useReducer(reducer,0)
    
  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=> dispatch({type : "INCREMENT"})}>Increment</button>
    <button onClick={()=> dispatch({type : "DECREMENT"})}>Decrement</button>
    </>
  )
}

export default ReduceComp