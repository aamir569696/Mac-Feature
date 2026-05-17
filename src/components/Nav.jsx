import React from 'react'
import './nav.scss'
import DateTime from './DateTime'
const Nav = () => {
  return (
   <nav>
    <div className="left">
        <div className="apple-icon">
            <img width={20} src="./apple.svg" alt="" />
        </div>
        <div className="nav-item">
            <p>Amir khan</p>
        </div>
          <div className="nav-item">
            <p>Terminal
            </p>
        </div>
          <div className="nav-item">
            <p>Window</p>
        </div>  <div className="nav-item">
            <p>File</p>
        </div>
    </div>
    <div className="right">

<div className="nav-icon">
  <img width={20} src="./wifi.svg" alt="" /></div>
<p><DateTime/></p>

    </div>
   </nav>
  )
}

export default Nav
