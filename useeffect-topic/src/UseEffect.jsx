// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'

// export const UseEffect = () => {
//     let [state,setstate]=useState("Darshan")
//     let handleClick=()=>{
//         setstate("pavan")
//     }
//     useEffect(()=>{
//         console.log("hi");   
//     },[state])    
//   return (
//     <div>
//         <h1>{state}</h1>
//         <button onClick={handleClick}>Click here</button>
//     </div>
//   )
// }


// import React from 'react'
// import { useState } from 'react';
// import { useEffect } from 'react';

// export const UseEffect = () => {
//     let [count1,setcount1]=useState(10);
//     let [count2,setconunt2]=useState(20);
//     let handlechange1 =()=>{
//         setcount1(count1+10);
//     }
//     let handlechange2=()=>{
//         setconunt2(count2+20);
//     }

//     useEffect(()=>{
//         console.log("hi");
//     },[count1])     //count1 is the dependance
//   return (
//     <div>
//         <h1>{count1}</h1>
//         <button onClick={handlechange1}>click</button> <hr/>
//         <h1>{count2}</h1>
//         <button onClick={handlechange2}>click</button> <hr/>
//     </div>
//   )
// }


// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'

// export const UseEffect = () => {
//     let [userData, setUserData] = useState([]);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       let res = await fetch("https://api.github.com/users").then((res)=>{res.json})
//       console.log(res);

//       let data = await res.json();
//       console.log(data);

//       setUserData(data);
//     };

//     fetchUsers();
//   }, []);

//   return (
//     <div>
//       <h2>Fetched Data</h2>
//       {userData.map((u) => (
//         <p key={u.id}>{u.login}</p>
//       ))}
//     </div>
//   );
// };


// import React from 'react'
// import { useEffect } from 'react'
// import { useState } from 'react'
// let data = await fetch("https://api.github.com/users")
//     .then((res) => res.json()); 

//   console.log(data);
//   setUserData(data);
// export const UseEffect = () => {
//     let [userData, setUserData] = useState([]);

//   useEffect(() => {
//     const fetchUsers = async () => {
//      let data = await fetch("https://api.github.com/users").then((res) => res.json()); 

//       setUserData(data);
//     };

//     fetchUsers();
//   }, []);

//   return (
//     <div>
//       <h2>Fetched Data</h2>
//       {userData.map((u) => (
//         <p key={u.id}>{u.login}</p>
//       ))}
//     </div>
//   );
// };


import React, { useState, useEffect } from "react";
import axios from "axios";

export const UseEffect = () => {
  const [id, setId] = useState("");
  const [btn, setBtn] = useState("");
  const [content, setContent] = useState({});

  const handleId = (e) => {
    setId(e.target.value);
  };

  const handleClick = (e) => {
    e.preventDefault();
    console.log(id);
    setBtn(id);
  };

  useEffect(() => {
    axios.get(`https://api.escuelajs.co/api/v1/users/${id}`)
      .then((res) => {
        console.log(res.data);
        setContent(res.data);
      })
  }, [btn]);

  return (
    <div>
      <input
        type="text"
        placeholder="Enter ID"
        onChange={handleId}
      />

      <button onClick={handleClick}>Get User</button>

    <aside>
        <h1>{content.name}</h1>
        <img src={content.avatar} height={"100px"} width={"100px"}/>
    </aside>
    </div>
  );
};