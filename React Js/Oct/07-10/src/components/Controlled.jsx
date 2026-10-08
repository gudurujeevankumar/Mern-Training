import React, { useState } from 'react'

function Controlled() {
  const [input,setInput] = useState('');
  function handleChange(e){
    console.log(e.target.value);
    setInput(e.target.value)
  }
  console.log("Control component rerendered")
  return (
    <div>
        <h3>This is controled form component</h3>
        <input type="text" name="" id="" value={input} onChange={handleChange}/>
        <h4>Data : {input}</h4>
    </div>
  )
}

export default Controlled
