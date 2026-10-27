import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Products() {


  let list = [
    {id:1,title:'Watch'},
    {id:2,title:'Apple'},
    {id:3,title:'Bag'},
    {id:4,title:'Laptop'},
  ]
  return (
    <>
      <h3>This is product page</h3>
      {
        list.map(ele => <Link to={`${ele.id}`}>
          <h4>{ele.title}</h4>
        </Link>)
      }

      <Outlet />
    </>
  )
}

export default Products
