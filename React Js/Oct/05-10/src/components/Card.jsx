import React from 'react'

function Card({product,handleInc,handleDec}) {
  return (
      <div className="card col-3 m-3">
        <div className="card-header">
          <h5>{product.pname}</h5>
        </div>
        <div className="card-body">
          <p>{product.category}</p>
          <button className='btn' onClick={() => handleDec(product.id)}> - </button>
          <span>{product.quantity}</span>
          <button className='btn' onClick={() => handleInc(product.id)}> + </button>
        </div>
    </div>
  )
}

export default Card
