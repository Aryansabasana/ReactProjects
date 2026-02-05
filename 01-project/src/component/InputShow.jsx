import React, { useState } from 'react'

export default function InputShow() {
    const[inputValue, setInputValue] = useState("")
    const[sumbitValue, setSumbitValue] = useState([])

    const handleInput=(event) => {
        setInputValue(event.target.value)
    };

    const submitted = () => {
      setSumbitValue(prev => [...prev, inputValue])
      setInputValue("")
    }
  return (
    <div>
      <input type="text" value={inputValue} onChange={handleInput}/>
      <button type='submit' onClick={submitted}>Submit</button>

      {sumbitValue.map((ele, index)=>(
        <p key={index}>{ele}</p>
      )

      )}  
      
    </div>
  ) 
}
