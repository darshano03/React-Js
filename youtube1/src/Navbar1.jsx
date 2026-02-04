import React, { Component } from 'react'

export default class Navbar1 extends Component {
  render() {
    return (
      <>
      <nav>
        <img src='https://logos-world.net/wp-content/uploads/2020/05/Black-YouTube-logo.png'alt=''/>
            <div className="search">
                <input type='text' placeholder ='     Search' id='search'/>
                
            </div>
        <h4 style={{marginRight:"40px",border:"1.3px solid black",borderRadius:"12px",padding:"7px"}}>Sign up</h4>
    </nav>
    </>
    )
  }
}
