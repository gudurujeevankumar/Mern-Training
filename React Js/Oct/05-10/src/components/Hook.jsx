import React, { useState } from 'react'

function Hook() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Count : {count}</h1>
      <button className="btn btn-warning m-2" onClick={()=>{if(count > 0 )setCount(count-1)}}>-1</button>
      <button className="btn btn-success m-2" onClick={()=>setCount(count+1)}>+1</button>

      <br />

      <button className="btn btn-success m-2" onClick={()=>setCount(count+2)}>+2</button>
      <button className="btn btn-success m-2" onClick={()=>setCount(count+5)}>+5</button>

      <br />
      <button className="btn btn-danger m-2" onClick={()=>setCount(0)}>Reset</button>
    </>
  )
}

export default Hook
