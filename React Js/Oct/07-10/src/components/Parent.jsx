import React, { useState } from 'react'
import Child from './Child';

function Parent() {
  const[city,setCity] = useState('Banglore');
  const[cData,setCdata] = useState('');

  function getData(data){
    setCdata(data);
  }
  return (
    <>
      <h1>This is from parent</h1>
      <Child city ={city} getData = {getData}/>
      <h5>This is child data : {cData}</h5>
    </>
  )
}

export default Parent
