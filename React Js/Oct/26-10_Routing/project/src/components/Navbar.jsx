import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav>
      <h1><Link to={'/'}>Logo</Link></h1>

      <ul>
        <li>
          <Link to={'/'}>Home</Link>
        </li>
        <li>
          <Link to={'/about'}>About</Link>
        </li>
        <li>
          <Link to={'/help'}>Help</Link>
        </li>
        <li>
          <Link to={'/contact'}>Contact</Link>
        </li>
        <li>
          <Link to={'/products'}>Products</Link>
        </li>

      </ul>

      <div className='btns'>
        <button>
          <Link to={'/login'}>Login</Link>
        </button>
        <button>
          <Link to={'/register'} >Registration</Link>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
