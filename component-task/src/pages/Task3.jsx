import React from "react";
import userdata from './user.json'


            console.log(userdata)
 const Task3=()=>{
    return(   
         userdata.map((item)=>{
            return(
                <>
                <h1>{item.login}</h1>
                <img src={item.avatar_url} height={100} width={150}/>
                </>
            )
         })
    )
}
export default Task3