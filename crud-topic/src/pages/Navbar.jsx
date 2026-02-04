import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navContainer">
        <div className="logo">CRUD APP</div>
        <div className="menublock">
            <ol>
                <li><Link to='/'>List user</Link></li>
                <li><Link to='/adduser'>Add user</Link></li>
                <li><Link to='/edituser'>Edit user</Link></li>
                <li><Link to='/login'>login</Link></li>
                <li><Link to='/register'>Register</Link></li>
            </ol>
        </div>
    </nav>
  )
}

export default Navbar