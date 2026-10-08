import React, { useState } from 'react'

function Child({city,getData}) {
  const[country,setCountry]=useState('India');

  function handleClick(){
    getData(country);
  }
  return (
    <div>
      <h1>This is from Child</h1>
      <button className="btn btn-outline-warning" onClick={handleClick}>Send Data</button>
    </div>
  )
}

export default Child
