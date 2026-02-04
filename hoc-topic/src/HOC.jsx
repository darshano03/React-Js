import React from 'react'
import { useState } from 'react'

function HOC(Originalcomponent){
    function newComponent(){
        let [state , setstate]=useState(0)

        let handlechange = ()=>{
            setstate(state+1)
        }
        return <Originalcomponent state={state} handlechange={handlechange}/>

    }
    return newComponent
}

export default HOC