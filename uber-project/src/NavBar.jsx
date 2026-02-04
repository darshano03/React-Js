import React from 'react'

const NavBar = () => {
  return (
    <nav className="navContainer">
        <div className="logo">
            <img src="https://marketing.dcassetcdn.com/blog/2018/September/Uber-Wordmark/DI_Uber-Wordmark_Banner_828x300.jpg" alt="" height={60} width={150}/>
            <a data-baseweb="link" aria-label="Uber homepage" href="https://www.uber.com/in/en/" target="_self" data-tracking-name="_79e70995-edbc-4fed-b2ca-3904aba7ac2d_logo.link_cta186" class="css-bLZDAV">Uber</a>
        </div>
        <div className="menuBolck"></div>
        <div className="loginBlock"></div>
    </nav>
  )
}

export default NavBar