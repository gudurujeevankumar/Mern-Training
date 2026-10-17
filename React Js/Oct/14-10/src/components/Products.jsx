import React, { useEffect, useState } from 'react'
import Card from './Card';
import ProductSkeleton from './ProductSkeleton';

function Products() {
  const[products,setProducts] = useState([]);
  const[isLoading,setIsLoading] = useState(true);
  const[isError,setIsError] = useState(false);
  useEffect(()=>{
    fetchingProducts();
  },[]);

  async function fetchingProducts(){
    try{
      let response = await fetch('https://fakestoreapi.com/products');
      let data = await response.json();
      setProducts(data);
    }
    catch(err){
      setIsError(err.message);
    }
    finally{
      setIsLoading(false)
    }
  }

  return (
    <>
      <div className="container mt-4">
        <div className="row g-3">
          {
            isLoading && <ProductSkeleton />
          }
          {
            isError && <h1>{isError}</h1>
          }
          {
            !isError && !isLoading &&
            products.map((prod) => {
            return <Card prod={prod} key={prod.id} />;
          })}
        </div>
      </div>
    </>
  )
}

export default Products
