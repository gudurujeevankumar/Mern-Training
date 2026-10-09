import React, { useState } from 'react'

function Conditional() {
  const[isLogin,setIsLogin] = useState(false);
  function handleChange(){
    setIsLogin(!isLogin);
    console.log(isLogin);
  }
  return (
    <>
      <button onClick={handleChange}>{isLogin ? 'Logout' : 'Login'}</button>
      {
        isLogin ? <h1>Welcome to home page</h1> : <h1>Please login ...</h1>
      }
    </>
  )
}

export default Conditional
