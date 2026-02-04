import React from 'react'


const Footer = () => {
  return (
    <div className="footerContainer">
        <div className="main">
         <div id='fname'>
               <h1>E-learn</h1><p>© 2025 E-learn, Inc. All rights reserved.</p>
         </div>
            <div className="SocialMediaLinks">
                <ul>
                    <li><i className="fa-brands fa-square-facebook" style={{color: "#f8f6f6ff"}}></i></li>
                    <li><i className="fa-brands fa-youtube" style={{color: "#f1efefff"}}></i></li> 
                    <li><i className="fa-brands fa-instagram" style={{color: "#f3eeeeff"}}></i></li>
                    <li><i className="fa-brands fa-twitter" style={{color: "#f8f6f6ff"}}></i></li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Footer