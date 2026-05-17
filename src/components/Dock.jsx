import React from 'react'
import './dock.scss'
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import Resume from './window/Resume'
const Dock = ({windows, setWindows}) => {
  return (
    <div>
     <footer className='dock'>

        <div
        onClick={()=>{setWindows(state =>({...state,github:true}))}}
        className="icon github"> <img src="/doc-icon/github.svg" alt="" /></div>
        
       
      
        <div 
        onClick={()=>{setWindows (state =>({...state,note:true}))}}
        className="icon note"> <img src="/doc-icon/note.svg" alt="" /></div>
     
        <div
        onClick={()=>{setWindows (state =>({...state,resume:true}))}}
        className="icon pdf"> <img src="/doc-icon/pdf.svg" alt="" /></div>


        <div
        onClick={()=>{setWindows (state =>({...state,spotify:true}))}}
        className="icon spotify"> <img src="/doc-icon/spotify.svg" alt="" /></div>

       <div
        onClick={()=>{setWindows (state =>({...state,eli:true}))}}
        className="icon cli"> <img src="/doc-icon/cli.svg" alt="" /></div>

        <div onClick={()=>{window.open("https://calendar.google.com/calendar/u/0/r?pli=1","_blank")}} className="icon calender"> <img src="/doc-icon/calender.svg" alt="" /></div>
       
         <div onClick={()=>{window.open("mailto:amir.khan@example.com", "_blank")}} className="icon mail"> <img src="/doc-icon/mail.svg" alt="" /></div>
        
        
         <div onClick={()=>{window.open("https://www.linkedin.com/in/muhammad-aamir-47a85b368","_blank")}} className="icon link"> <img src="/doc-icon/link.svg" alt="" /></div>
     </footer>
    </div>
  )
}

export default Dock
