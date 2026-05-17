import React from "react";
import { Rnd } from "react-rnd";
import  "./window.scss";
const MacWindow = ({children,width=500,height=400,windowName,windowKey, windows, setWindows}) => {
  return (
    <Rnd
    default={{
      width:width,
      height:height,
      x:150,
      y:150
    }}
    >
      <div className="window">
        <div className="nav">
          <div className="dots">
            <div 
            onClick={()=>setWindows(state=>({...state,[windowKey]:false}))}
            className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <p>amir khan</p>
        </div>

<div className="main-content">
<div>{children}</div>
</div>

      </div>
    </Rnd>
  );
};

export default MacWindow;
