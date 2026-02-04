import React from 'react'
import { Link,  } from 'react-router-dom'
const Nav = () => {
  return (
    <nav className="navContainer">
        <aside className="logo">
        <Link to='/'>
          <img src='https://play-lh.googleusercontent.com/wpnNPYIrdHC3Q_bcFXGpwoMvFvvvQnZJHmFKzumq5ZTRZKIzfxURAUGOMqhPhVxnggY' height={60} width={60}/>
        </Link>
        </aside>
        <aside className="menuBlock">
            <ul>
                <li><Link to='/mens'>Mens</Link></li>
                <li><Link to='/womens'>Womens</Link></li>
                <li><Link to='/kids'>Kids</Link></li>
                <li><Link to='/home'>Home</Link></li>
                <li><Link to='/genz'>genz</Link></li>
                <li><Link to='/studio'>Studio <sup style={{color:"red"}}>New</sup></Link></li>
            </ul>
        </aside>
        <aside className="search">
            <input type='search' placeholder=' 🔍 Search for any porduct'/>
        </aside>
    </nav>
  )
}

export default Nav