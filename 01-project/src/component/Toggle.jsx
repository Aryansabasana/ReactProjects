import React, { useState } from 'react'


export default function Toggle() {
    const [stat, setState] = useState(true);

    function n() {
        if(stat) {
            setState(false)
        }
        else{
            setState(true)
        }
    }

  return (
    <div>
      <button onClick={n}>{stat ? "On" : "Off"}</button>
      
    </div>
  )
}
