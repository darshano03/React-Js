import React, { useContext, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import Loginpop from '../login/Loginpop'
import { useCartContext } from '../cart/CartContext1'



const Navbar = () => {
    let navigate = useNavigate()
    let [ispop,setpop]=useState(false)
    let {items}=useCartContext()              //getting the item througnh
  
    let  user=JSON.parse(localStorage.getItem("userdata"))
    let IsLogged=localStorage.getItem("LoggedIn")=="true"
    let handleLogout=()=>{
      localStorage.clear()
      navigate(0)
    }
    let OnClickLogo =()=>{
      navigate('/')
    }

   const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
    <div className="navcontainer">
        <div className="logo" onClick={OnClickLogo}>
          <h1>E-cart</h1>
        </div>
        
          <div className="menuicons" onClick={() => setMenuOpen(!menuOpen)}>
          <i className="fa-solid fa-bars"></i>
          </div>
          <div id="cart2">
            <li><Link to='/cart'><i className="fa-solid fa-cart-shopping" style={{color: "#050505b1"}}>
                <sup id='cartadded'  style={{fontSize:"small"}}>{items}</sup>
            </i></Link></li>  
          </div>
       

        <div className={`menuBlock ${menuOpen ? "open" : ""}`}>
          <ol>
            <li><Link to='/' onClick={()=> setMenuOpen(false)}>Home</Link></li>
            <li><Link to='/shop' onClick={()=> setMenuOpen(false)}>Shop</Link></li>
            <li><Link to='/about' onClick={()=> setMenuOpen(false)}>About</Link></li>
            <li><Link to='/contact' onClick={()=> setMenuOpen(false)}>Contact</Link></li>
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
                    <li onClick={()=>setpop(true)} ><a>Login</a></li>
                    {/* <li><Link to='/login'>Login</Link></li> */}
                    <li><Link to='/register' onClick={()=> setMenuOpen(false)}>Register</Link></li>
                  </>
                )
            }        
          </ol>
          <li><Link to='/cart'><i className="fa-solid fa-cart-shopping" style={{color: "#050505b1"}}>
                        <sup id='cartadded'  style={{fontSize:"small"}}>{items}</sup>
          </i></Link></li>  
        </div>
      </div>
      {ispop && <Loginpop onClose={()=> setpop(false)}/>}
        
    </>
      )
}

export default Navbar