import React from 'react'
import { Link, useNavigate } from 'react-router-dom'



const Navbar = () => {
    let user = JSON.parse(localStorage.getItem('userdata'))||{}
    let login = localStorage.getItem('isLoggedIn')=='true'
    let navigate = useNavigate()
    console.log(user);
    
    let handlelogout=()=>{
      localStorage.clear()
      navigate('/')
    }

  return (
    <div className="navContainer">
      
        <div className="logo">
            <h1><Link to='/'>E-learn</Link></h1>
        </div>

        <div className="menuBlock">
            <ol>
                <li><Link to='/'>home</Link></li>
                <li><Link to='/courses'>courses</Link></li>
                <li><Link to='/contactus'>contact us</Link></li>
                <li><Link to='/trainers'>Trainers</Link></li>
                {
                  login ?(
                    <>
                    <li><span>hi , {user.username}</span></li>
                    <button id='logout' onClick={handlelogout}>Logout</button>
                    </>
                  ) :
                  <>
                   <li><Link to='/login'>login</Link></li>
                   <li><Link to='/register'>register</Link></li>
                  </>
                }
               
            </ol>
        </div>
    </div>
  )
}

export default Navbar