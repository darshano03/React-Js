import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Nav = () => {
  let user = JSON.parse(localStorage.getItem('userDegtails')) || {}
  let isLoggedIn = localStorage.getItem("isLoggedIn")=="true";
  let navigate = useNavigate();

  let handleLogout=()=>{
    localStorage.clear()
    navigate('/')
  }
  return (
    <div className="navContainer">
        <div className="logo">
            <h1>E-learn</h1>
        </div>

        <div className="menuBlock">
            <ol>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/courses">Courses</Link></li>
                <li><Link to="/contactus">Contact Us</Link></li>
                <li><Link to="/trainers">Trainers</Link></li>
                {
                  !isLoggedIn ?(
                    <>
                    <li><Link to="/login">Login</Link></li>
                    <li><Link to="/register">Register</Link></li>
                    </>
                  ):
                  <>
                  <li>hi,{user.username}</li>
                  <li id='logout' onClick={handleLogout}>logout</li>
                  </>
                }
                
            </ol>
        </div>
    </div>
  )
}

export default Nav