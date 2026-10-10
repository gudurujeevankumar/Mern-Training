import React from 'react'

function Nav() {
  return (
    <>
      <nav className="nav container-fluid bg-warning p-3 d-flex justify-content-between">
        <a href="" className="navbar-brand"><h3>Todo</h3></a>
        <button className="btn btn-primary">Count : {3}</button>
      </nav>
    </>
  )
}

export default Nav
