import React, { useState } from 'react'

function Color() {
  const [bgColor,setBgcolor] = useState('pink')
  let style = {
    width:'200px',
    height: '200px',
    backgroundColor: bgColor
  }
  return (
    <>
      <div style={style}></div>
      <button className="btn btn-primary" onClick={()=>setBgcolor('skyBlue')}>Change Color</button>
    </>
  )
}

export default Color
