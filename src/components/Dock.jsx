import './dock.scss'

const Dock = ({setWindowState}) => {
    return (
        <footer className='dock'>
            <div
            onClick={()=>{setWindowState(state=>({...state, github:true}))}} 
            className="icon github"><img src="/doc-items/github.svg" alt="" /></div>
            <div
            onClick={()=>{window.open('https://calendar.google.com/',"_blank")}} 
            className="icon calender"><img src="/doc-items/calender.svg" alt="" /></div>
            <div
            onClick={()=>{window.open('mailto:akshusaraf2004@gmail.com',"_blank")}} 
            className="icon mail"><img src="/doc-items/mail.svg" alt="" /></div>
            <div
            onClick={()=>{setWindowState(state=>({...state, note:true}))}} 
            className="icon note"><img src="/doc-items/note.svg" alt="" /></div>
            <div
            onClick={()=>{setWindowState(state=>({...state, resume:true}))}} 
            className="icon pdf"><img src="/doc-items/pdf.svg" alt="" /></div>
            <div 
            onClick={()=>{setWindowState(state=>({...state, spotify:true}))}}
            className="icon spotify"><img src="/doc-items/spotify.svg" alt="" /></div>
            <div
            onClick={()=>{window.open('https://www.linkedin.com/in/akshansh-saraf-b5762730b/',"_blank")}} 
            className="icon link"><img src="/doc-items/link.svg" alt="" /></div>
            <div 
            onClick={()=>{setWindowState(state=>({...state, cli:true}))}}
            className="icon cli"><img src="/doc-items/cli.svg" alt="" /></div>
        </footer>
    )
}

export default Dock
