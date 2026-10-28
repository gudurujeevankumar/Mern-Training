import React from 'react'

function Navbar() {
  return (
    <>
      <nav className="container-fluid p-3 bg-primary text-light">
        <div className="d-flex justify-content-between">
          <h3 className=''>Moviez</h3>

          <ul className='d-flex justify-content-between gap-5'>
            <li>Dashboard</li>
            <li>Movies</li>
            <li>Movielist</li>
          </ul>

          <div className="btns d-flex align-items-center gap-3">
            <button className="btn btn-light">Login</button>
            <button className="btn btn-light">Register</button>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
