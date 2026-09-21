import React from 'react'

function Card({ fl }) {

  let { title, img, desc } = fl

  return (
    <div className="col-3">
      <div className="card">

        <div className="card-header text-center">
          <h3>{title}</h3>
        </div>

        <div className="card-body">
          <img
            src={img}
            alt=""
            className="img-fluid"
          />
        </div>

        <div className="card-footer">
          <p>{desc}</p>
        </div>

      </div>
    </div>
  )
}

export default Card
