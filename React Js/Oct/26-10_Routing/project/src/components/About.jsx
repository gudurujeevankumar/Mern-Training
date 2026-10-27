import React from 'react'
import { Outlet, Link } from 'react-router-dom'

function About() {
  return (
    <>
      <h1>This is About page</h1>

      <button><Link to={'profile'}>Go to Profile</Link></button>
      <button><Link to={'dashboard'}>Go to Dashboard</Link></button>
      <Outlet />
    </>
  )
}

export default About
