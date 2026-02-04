// import React, { Component } from "react";
// import Child from './Child' 
// class Parent extends Component{
//     render(){
//         let data={
//             sname:"darshan",
//             age:22,
//             id:100,
//             collage:"vvce",
//             ph:29884982893
//         }         
//         return(
//             <>
//             <h1>Parent Component</h1>
//             <hr/>
//             <Child data={data}/>
//             </>
//         )
//     }
// }
// export default Parent


//!props with FBC
// import React from "react";
// import Child from "./Child"
// const Parent =()=>{
//     return (
//       <>
//       <h1>Parent Component</h1>
//       <Child uname="darshan" age={22}/>
//       </>
//     )
// }
// export default Parent


// import React from 'react'
// import Child from './Child'
// export const Parent = () => {
//     let data={
//             sname:"darshan",
//             age:22,
//             id:100,
//             collage:"vvce",
//             ph:988996546,
//             address:"473 mysore katnataka india asia"
//         }
//   return (<>
//     <h1>Parent</h1>
//     <Child student={data}/>
//     </>
//   )
// }
// export default Parent


// import React from 'react'
// import Child from './Child'
// export const Parent = () => {
//     let skills=["web","sql","jsx","java","python","React","js"]
//   return (
//     <>
//     <div>Parent</div>
//     <Child skills={skills}/>
//     </>
//   )
// }
// export default Parent


// props children
import React from 'react'
import Child from './Child'
export const Parent = () => {
  return (
    <>
    <h1>Parent</h1>
    <Child>
        <h1>my name is darshan</h1>
        <h2>i am a developer </h2>
        <table border={"2px"}>
            <tr>
                <td>1</td>
                <td>2</td>
            </tr>
            <tr>
                <td>3</td>
                <td>4</td>
            </tr>
        </table>
    </Child>
    </>
  )
}
export default Parent


// // default props using fbc
// import React from 'react'
// import Child from './Child'
// export const Parent = () => {
//   return (
//     <>
//     <h1>Parent</h1>
//     {/* <Child name="darshan" age={98} course="java"/> */}
//     <Child/>
//     </>
//   )
// }
// export default Parent


// default props using cbc

// import React, { Component } from 'react'
// import Child from './Child'

// export default class Parent extends Component {
//   render() {
//     return (
//       <>
//       <h1>Parent</h1>
//       <Child sname="darshan" age={34} course="java"/>
//       <Child/>
//       <Child course="webTec"/>
//       </>
//     )
//   }
// }
