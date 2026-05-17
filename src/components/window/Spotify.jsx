import React from 'react'
import MacWindow from './MacWindow'
import './spotify.scss'
const Spotify = ({windowKey, windowName, windows, setWindows}) => {
  return (
    <MacWindow windowName={windowName} windowKey={windowKey} windows={windows} setWindows={setWindows} width='25vw'>
        <div className="spotify-window">
            <iframe src="https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M" width="100%" height="100%" frameBorder="0" allowtransparency="true" allow="encrypted-media"></iframe>
        </div>
    </MacWindow>
  )
}

export default Spotify