import React from 'react'
import { Rnd } from 'react-rnd'
import './window.scss'

const MacWindow = ({children, width='50vw', height='50vh', windowName, setWindowState}) => {
  return (
    <Rnd
    default={{
        height:height,
        width:width,
        x:300,
        y:200
    }}
    >
        <div className="window">
            <div className="nav">
                <div className="dots">
                    <div onClick={()=>setWindowState(state=>({...state, [windowName]:false}))} className="dot red"></div>
                    <div className="dot yellow"></div>
                    <div className="dot green"></div>
                </div>

                <div className="title"><p>akshanshsaraf - zsh</p></div>
            </div>
            <div className="main-content">
                {children}
            </div>
        </div>
    </Rnd>
  )
}

export default MacWindow
