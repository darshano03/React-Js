import React ,{ useState } from "react"

const Task4 =()=>{
    let [student,setStudent]=useState({
            sname:"prajwal",
            id:203,
            age:25,
            address:{
                door_no:53,
                area:"rr nagar",
                city:"mysore",
                state:"karnatak"
            }
        }
    )
   let changeData =()=>{
    setStudent({sname:"Darshna",
            id:2083,
            age:35,
            address:{
                door_no:5443,
                area:"btn nagar",
                city:"Bangalore",
                state:"karnatak"}
            }
    )
   }
    return(
        <>
        <h1>{student.id} Name is {student.sname} age is {student.age}</h1>
        <h1>address : {student.address.door_no}  , {student.address.area} ,{student.address.city},{student.address.state}</h1>
        <button onClick={changeData}>changeData</button>
        </>
    )
}

export default Task4