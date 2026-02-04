// import React, { Component } from "react";
// class Child extends Component {
//     render(){       
//          let {sname,id,collage,ph,age}=this.props.data;
//         return(
//             <>
//             <h1>child Component</h1>
//             <h3>id:{id} . {sname} age is {age} collage {collage} phone no is {ph}</h3>
//             </>
//         )
//     }
// }
// export default Child



// import React from "react";
// import React, { Component } from 'react'
// export default class Child extends Component {
//   render() {
//     let skills=[web,git,java,css,html,devops,computer networking]
//     return (
//       <div>Child</div>
//     )
//   }
// }


//!props with FBC
// import React from "react";
// const Child =(props)=>{
//     return (
//       <>
//       <h1>Child Component</h1>
//       <p>name is {props.uname} age is {props.age}</p>
//       </>
//     )
// }
// export default Child


// import React from 'react'
// export const Child = (props) => {
//   let {sname,id,collage,ph,age,address}=props.student;
//   return (
//     <>
//       <h1>Child</h1>
//       <h3>id:{id}  {sname} age is {age} collage {collage} phone no is {ph}</h3>
//       <p>Address : {address}</p>
//      </>   
//   )
// }
// export default Child


// import React from 'react'

// export const Child = (props) => {
//   return (
//       <>
//        <div>Child</div>
//        <h1>Skills are 
//         <ol>{
//           props.skills.map((item)=>{
//             return(<li>{item}</li>)
//           })}
//         </ol>
//        </h1>
//       </>
//   )
// }
// export default Child
// import React from 'react'

import React from "react"
export const Child = (props) => {
  return (
    <>
    <h1>child</h1>
    <aside>
      {props.children}
    </aside>
    </>
  )
}
export default Child


// // default props using fbc
// import React from 'react'

// export const Child = (props)) => {
//   let {name ="prajwal" ,age=23 , course="python"}=props
//   return (
//     <>
//     <h1>Child</h1>
//     <h2> hi, my name is {name} and age is {age} i have completed the {course} course</h2>
//     </>
//   )
// }
// export default Child


// // default props using cbc
// import React, { Component } from 'react'

// export default class Child extends Component {
//   render() {
//     let {sname,age,course}=this.props
//     return (
//     <>
//     <h1>Child</h1>
//     <h2> hi, my name is {sname} and age is {age} i have completed the {course} course</h2>
//     <hr/>
//     </>
//   )
//   }
// }
// Child.defaultProps={
//   sname:"prajwal",
//   age:25,
//   course:"python"
// }