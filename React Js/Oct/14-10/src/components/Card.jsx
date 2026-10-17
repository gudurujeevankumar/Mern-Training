import React from 'react';

function Card({ prod }) {
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div className="card h-100 text-center">

        <div className="card-body">
          <img
            src={prod.image}
            alt={prod.title}
            className="img-fluid"
            style={{
              height: '200px',
              width: '100%',
              objectFit: 'contain'
            }}
          />

          <h6 className="mt-3">{prod.title}</h6>
        </div>

        <div className="card-footer bg-white mt-auto">
          <h5>
            Price: <span>${prod.price}</span>
          </h5>

          <button className="btn btn-warning w-100">
            Buy Now
          </button>
        </div>

      </div>
    </div>
  );
}

export default Card;
