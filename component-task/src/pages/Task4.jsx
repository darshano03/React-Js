import React from "react";
import udata from './user.json'

let Task4 =()=>{
            let rd=udata[Math.floor(Math.random()*udata.length)]
            return(
                <>
                <h1>{rd.login}</h1>
                <img src={rd.avatar_url} height={100} width={150}></img>
                </>

            )  
    
}
export default Task4