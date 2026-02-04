// import React, { useState } from 'react'

// export const ControlledForms1 = () => {
//     let [username,Setusername]=useState(null)
//     let [password ,setpassword]=useState(null)
//     let [email,setemail]=useState(null)

//     let handleUsername=(e)=>{
//         Setusername(e.target.value)
//     }
//     let handlepassword=(e)=>{
//         setpassword(e.target.value)
//     }
//     let handleEmail=(e)=>{
//         setemail(e.target.value)
//     }
//     let handleSubmit=(e)=>{
//         e.preventDefault()
//         console.log(username , password);
        
//     }
//   return (
//     <>
//     <form onSubmit={handleSubmit}>
//         <fieldset>
//             <legend>my Form</legend>
//             <lable htmlfor="username">Username</lable>
//             <input type='text' onChange={handleUsername} placeholder='Enter the username' name='username' id='username'/>
//             <br/>
//             <label htmlFor='password' > Password </label>
//             <input type='password' onChange={handlepassword} placeholder='Enter the password' name='password' id='password'/> 
//             <br/>
//              <label htmlFor='email'>Email id</label>
//             <input type='email' onChange={handleEmail} id='email' placeholder='Enter the email'/>
//             <br/><br/>
//             <button >Submit</button>
//         </fieldset>
//     </form>
//     </>
//   )
// }

import React, { useState } from 'react'

export const ControlledForms1 = () => {
    let [res,setres]=useState(null)
    let [formdata,setformdata]=useState({
        username:"",
        password:"",
        email:"",
        phoneno:"",
        Image:"",
        Gender:"",
        state:"",
        date:"",
        address:""

    })
    

    let handlechange=(e)=>{
        setformdata({ ...formdata, [e.target.name]:e.target.value})
    }

    
    let handleSubmit=(e)=>{
        e.preventDefault() 
        setres(1)
         console.log(formdata.username , formdata.password);       
    }
  return (
    <>
    <form onSubmit={handleSubmit}>
        <fieldset>
            <legend>my Form</legend>
            <label htmlFor='username'>Username  </label>
            <input type='text' onChange={handlechange} placeholder='Enter the username' name="username" />
            <br/>
            <label htmlFor='password' > Password </label>
            <input type='password' onChange={handlechange} placeholder='Enter the password' name='password'/> 
            <br/>
             <label htmlFor='email'>Email id  </label>
            <input type='email' onChange={handlechange} name='email' placeholder='Enter the email'/>
            <br/>
            <label htmlFor='phoneno' >Phone no  </label>
            <input type='tel' onChange={handlechange} id='phoneno' name='phoneno' placeholder='Enter the phone no'/><br/>
            <label htmlFor='Image' >Image Url  </label>
            <input type='url' onChange={handlechange} id="Image" name='Image' placeholder='Enter the Image url'/><br/>
            <label htmlFor='date' >Enter DOB  </label>
            <input type='date' onChange={handlechange} name='date' placeholder='enter the date'/><br/>
            <label htmlFor='address'>Address  </label><br/>
            <textarea name='address'onChange={handlechange}   placeholder='Enter the Address' rows={10} cols={20}/>
            <br/>
            <label htmlFor='state' >State  </label>
            <select onChange={handlechange} name='state'>
                <option  value="" >Select State</option>
                <option  value="karnataka">karnataka</option>
                <option  value="tamil nadu">tamil nadu</option>
                <option  value="kerla">kerla</option>
            </select><br/>
            <label htmlFor='Gender'>Gender</label>
            <label><input type='radio' onChange={handlechange} name='Gender' value={"Male"} id='male'/>Male</label>
            <label><input type='radio' onChange={handlechange} name='Gender' value={"Female"} id='female'/>Female</label>
            <br/>
            <button >Submit</button>
        </fieldset>
    </form>
    {
        res && (
            <>
            <h1>Form data</h1>
            <img src={formdata.Image} height={"100px"} width={"100px"} style={{objectFit:"contain"}}/>
            <p> User name :{formdata.username}</p>
            <p>Email id :{formdata.email}</p>
            <p>phone number : {formdata.phoneno}</p>
            <p>DOB : {formdata.date}</p>
            <p>Address :{formdata.address}</p>
            <p>Gender : {formdata.Gender}</p>
            <p>State : {formdata.state}</p>
           
            </>
        )
    }
    </>
  )
}
