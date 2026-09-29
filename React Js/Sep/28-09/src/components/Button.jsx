import React from 'react'

function Button({children , color ='primary'}) {
  return (
    <>
      <button className={`btn btn-${color} m-2`}>
        {children}
      </button>
    </>
  )
}

export default Button
