import React from 'react'
import MacWindow from './MacWindow'
import './resume.scss'

const Resume = ({windowKey, windowName, windows, setWindows}) => {
  return (
    <MacWindow windowName={windowName} windowKey={windowKey} windows={windows} setWindows={setWindows}>
        <div className="resume-window">
            <embed src="./Resume.pdf" frameBorder="4"></embed>
        </div>
    </MacWindow>
  )
}

export default Resume