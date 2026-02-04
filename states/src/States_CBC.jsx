// import React from "react";
// import { Component } from "react";

// export default class State_CBC extends Component{
//     constructor(){
//         super();
//         this.state={
//             username:"darshan",
//             age:22
//         }
//     }
//     render(){
//         return(
//             <>
//             <h1>my name is {this.state.username} age is {this.state.age}</h1>
//             </>
//         )
//     }
// }

// // states with state object way
// import React from "react";
// import { Component } from "react";

// export default class State_CBC extends Component{
//     render(){
//          this.state={
//             username:"darshan",
//             age:22,
//             address:{
//                 door_no:233,
//                 area:"rr nagar",
//                 city:"mysore",
//                 state:"karnataka",
//                 pincode:389382
                
//             }
//         }
//         let{door_no,area,state,pincode,city}=this.state.address
//         return(
//             <>
//             <h1>my name is {this.state.username} age is {this.state.age}</h1>
//             <h2>address is {door_no} {area} {state} {pincode}</h2>
//             </>
//         )
//     }
// }

import React, { Component } from 'react'

export default class States_CBC extends Component {     
    constructor(){
        super();
        this.state={
        Name:"Prajwal",
        age:22,
        skills:["java","python","css","html","react","js"],
        img:"https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE="
    }
}

         changeData = () => {
            this.setState({
                     Name: "Jeevan",
                     age:40,
                     img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoFRQjM-wM_nXMA03AGDXgJK3VeX7vtD3ctA&s"
                     });
           };
               changeData1 = () => {
            this.setState({
                     Name: "hfhjhj",
                     age:43,
                     img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM6MtqEoM1Nam_gFc8eBojH9m-T0LJk9iMnF8l9QVUxs_QwGQVbRGRN26Aic61_NygvwqhoVEfuLeqMzs-OKQa1126o3zuu9uf5Pj5m_s&s=10"
                     });
           };
               reset = () => {
            this.setState({
                     Name: "Prajwal",
                     age:22,
                     img:"https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE="
                     });
           };

         
    
      
  render() {
    
    let {Name,age,skills,img} = this.state

    return (
      <div id='a1'>
      <img src={img} alt=''/>
      <h3>My name is {Name}</h3>
      <button onClick={this.changeData}>Change Data 1</button>
      <button onClick={this.changeData1}>Change Data 2</button>
      <button onClick={this.reset}>Reset</button>
      <h3>Age:{age}</h3>
      <h3>skills are </h3>
      <ol>
          {
            skills.map(skill=>{
                return(<li style={{fontWeight:"bold"}}>{skill}</li>)
            }
            )
        }
      </ol>
      </div>
    )
  }
}
