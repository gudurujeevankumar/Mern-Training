import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function datahandeling() {
      try {
        let res = await axios.get('https://fakestoreapi.com/products');
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    }
    datahandeling();
  }, []);

  return (
    <div className="container-fluid p-4">
      <div className="row">

        <div className="col-md-8">
          <div className="row row-cols-1 row-cols-md-2 g-3">
            {products.map((product) => (
              <div className="col" key={product.id}>
                <div className="card h-100 p-3">
                  <img src={product.image} alt={product.title} className="card-img-top" style={{ height: '180px', objectFit: 'contain' }} />
                  <div className="card-body">
                    <h6 className="card-title">{product.title.slice(0, 45)}...</h6>
                    <p className="text-muted small">{product.category}</p>
                    <h5>${product.price}</h5>
                    <button className="btn btn-primary btn-sm">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-4">

        </div>
      </div>
    </div>
  );
}

export default Products;
