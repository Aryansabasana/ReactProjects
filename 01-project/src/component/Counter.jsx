import React from 'react'
import { useState } from 'react'

export default function Counter() {

 const [count, setCount] = useState(0)

  function inc() {
    setCount(count+1)
    
  }

  function dec() {
    setCount(count-1)
    if(count==0) {
      setCount(0)
    }
  }

  function res() {
    setCount(0)
    
  }
  return (
    <div>
      
      <h1>Aryan Sabasana</h1>
      <h2>{count}</h2>
      <button onClick={inc}>Increase</button>
      <button disabled={count===0} className='decr' onClick={dec}>Decrease</button>
      <button onClick={res}>Reset</button>
    </div>
  )
}
