import React, { useState } from 'react'
import './app.scss'
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/window/Github'
import Note from './components/window/Note'
import Resume from './components/window/Resume'
import Spotify from './components/window/Spotify'
import Eli from './components/window/Eli'

const App = () => {

  const [windows, setWindows] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    eli: false,
    
  })

  return (
   <main>
    <Nav/> 
  <Dock windows={windows} setWindows={setWindows}/>
  {windows.github && <Github windowKey="github" windowName="GitHub" windows={windows} setWindows={setWindows}/>}
  {windows.note && <Note windowKey="note" windowName="Note" windows={windows} setWindows={setWindows}/>}
  {windows.resume && <Resume windowKey="resume" windowName="Resume" windows={windows} setWindows={setWindows}/>}
  {windows.spotify && <Spotify windowKey="spotify" windowName="Spotify" windows={windows} setWindows={setWindows}/>}
  {windows.eli && <Eli windowKey="eli" windowName="CLI" windows={windows} setWindows={setWindows}/>}
   </main>
  )
}

export default App
