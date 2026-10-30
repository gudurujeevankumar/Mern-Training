import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

function Counter() {

  const count = useSelector(count => count.count);
  const dispatch = useDispatch()
  return (
    <>
      <h1>This is counter</h1>
      <h3>Count : {count}</h3>

      <button className="btn btn-primary ms-2" onClick={() => dispatch({ type: 'INC' })}>Inc 1</button>
      <button className="btn btn-primary ms-2" onClick={() => dispatch({ type: 'DEC' })}>Dec 1</button>
      <button className="btn btn-primary ms-2" onClick={() => dispatch({ type: 'INCBY', payload: 5 })}>Inc Val</button>
      <button className="btn btn-primary ms-2" onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </>
  )
}

export default Counter
