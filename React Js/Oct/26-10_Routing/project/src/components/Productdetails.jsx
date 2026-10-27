import React from 'react'
import { useParams } from 'react-router-dom';

function Productdetails() {
  let { id } = useParams();

  return (
    <>
      <h1>This is product page</h1>
      <h4>Product : {id}</h4>

    </>
  )
}

export default Productdetails
