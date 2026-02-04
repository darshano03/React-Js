// import React, { useState } from "react";

// let States_FBC =()=>{
//     let [name,setname]=useState("hemanth");
//     let[age,setage]=useState(23);
//     return(
//         <>
//         <div className="a1">
//         <h1>hi my name is {name} age {age}</h1>
//         </div>
//         </>

//     )
// }
// export default StatesWithFBC

import React, { useState } from "react";

const States_FBC =()=>{
    let [emp,setEmp]=useState({
        Name:"prajwal",
        age:32,
        address:"Mysore",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoFRQjM-wM_nXMA03AGDXgJK3VeX7vtD3ctA&s"
    })
    let emp1=()=>{
        setEmp({Name:"Jeevan",
        age:42,
        address:"Bangalore",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM6MtqEoM1Nam_gFc8eBojH9m-T0LJk9iMnF8l9QVUxs_QwGQVbRGRN26Aic61_NygvwqhoVEfuLeqMzs-OKQa1126o3zuu9uf5Pj5m_s&s=10"
    })
    }
    return(
        <>
        <div className="a1">
            <img src={emp.img}/>
           <h1>hi my name is {emp.Name} age {emp.age} . i am from {emp.address}</h1>
           <button onClick={emp1}>change data</button>
        </div>
        </>
    )
}

export default States_FBC ;