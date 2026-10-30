import { useReducer } from "react"
import CounterReducer from "../reducers/CounterReducer";

function Counter() {
  const [count,dispatch] = useReducer(CounterReducer,0);
  return (
    <>
      <h1>This is counter</h1>
      <h2>Count is : {count}</h2>
      <button className="btn btn-primary ms-2" onClick={()=>dispatch({type: 'INC'})}>Inc 1</button>
      <button className="btn btn-primary ms-2" onClick={()=>dispatch({type: 'DEC'})}>Dec 1</button>
      <button className="btn btn-primary ms-2" onClick={()=>dispatch({type: 'INCBY', payload : 5})}>Inc Val</button>
      <button className="btn btn-primary ms-2" onClick={()=>dispatch({type: 'RESET'})}>Reset</button>
    </>
  )
}

export default Counter;
