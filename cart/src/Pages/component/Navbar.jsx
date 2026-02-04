import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'


const Navbar = () => {
    let navigate = useNavigate()
    let [ispop,setpop]=useState(false)
    
    let  user=JSON.parse(localStorage.getItem("userdata"))
    let IsLogged=localStorage.getItem("LoggedIn")=="true"
    let handleLogout=()=>{
      localStorage.clear()
      navigate(0)
    }
    
  return (
    <>
    <div className="navcontainer">
        <div className="logo"><h1>E-cart</h1></div>
        <div className="menuBlock">
          <ol>
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/shop'>Shop</Link></li>
            <li><Link to='/about'>About</Link></li>
            <li><Link to='/contact'>Contact</Link></li>
            {
              IsLogged?
                (
                  <>
                      <a>hi,{user[0].username}</a>
                      <li><a onClick={handleLogout}>Logout</a></li>
                  </>
                )
                :(
                  <>
                    {/* <li onClick={()=>setpop(true)}>Login</li> */}
                    <li><Link to='/login'>Login</Link></li>
                    <li><Link to='/register'>Register</Link></li>
                  </>
                )
            }

          </ol>
        </div>
      </div>
      {/* {ispop && <Loginpop onClose={()=> setpop(false)}/>} */}
    </>
      )
}

export default Navbar