import React from 'react'
import './nav.scss'
import DateTime from './DateTime'

const Nav = () => {
  return (
    <nav>
        <div className="left">
            <div className="apple-icon">
                <img src="/nav-icons/apple.svg" alt="" />
            </div>

            <div className="nav-icon">
                <p>Akshansh Saraf</p>
            </div>

            <div className="nav-icon">
                <p>File</p>
            </div>

            <div className="nav-icon">
                <p>Window</p>
            </div>

            <div className="nav-icon">
                <p>Terminal</p>
            </div>
        </div>
        <div className="right">
            <div className="nav-icon">
                <img src="/nav-icons/wifi.svg" alt="" />
            </div>

            <div className="nav-icon">
                <div><DateTime/></div>
            </div>
        </div>
    </nav>
  )
}

export default Nav
