import React, { useState } from 'react'
import Card from './Card';

function Product() {
  let products = [
    { id: 1, pname: 'Mobile', category: 'Electronics', quantity: 0 },
    { id: 2, pname: 'Laptop', category: 'Electronics', quantity: 0 },
    { id: 3, pname: 'Headphones', category: 'Accessories', quantity: 0 },
    { id: 4, pname: 'Keyboard', category: 'Accessories', quantity: 0 },
    { id: 5, pname: 'Mouse', category: 'Accessories', quantity: 0 },
    { id: 6, pname: 'Monitor', category: 'Electronics', quantity: 0 },
    { id: 7, pname: 'Smart Watch', category: 'Wearables', quantity: 0 },
    { id: 8, pname: 'Tablet', category: 'Electronics', quantity: 0 },
    { id: 9, pname: 'Power Bank', category: 'Accessories', quantity: 0 },
    { id: 10, pname: 'Bluetooth Speaker', category: 'Audio', quantity: 0 }
  ];

  const[product, setProduct] = useState(products)

  function handleInc(id){
    console.log(id, 'Was incrementing..');
    setProduct(prev => prev.map(ele => ele.id === id ? {...ele, quantity: ele.quantity + 1} : ele));
  }
  function handleDec(id){
    console.log(id);
    setProduct(prev => prev.map(ele => ele.id === id ? { ...ele, quantity: ele.quantity - 1 } : ele));

  }
  return (
    <>
    <div className="row">
        {
          product.map((product) => {
            return (
              <Card key={product.id} product = {product} handleInc = {handleInc} handleDec = {handleDec}/>
            )
          })
        }
    </div>
    </>
  )
}

export default Product
