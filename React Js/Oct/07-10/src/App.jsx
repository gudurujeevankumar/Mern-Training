import React from 'react'
import Nav from './components/Nav'
import Parent from './components/Parent'
import Controlled from './components/Controlled'
import Login from './components/Login'
import Uncontroled from './components/Uncontroled'
import Registration from './components/Registration'


function App() {
  console.log("App component rerendered")

  return (
    <>
    <Nav />
    {/* <Parent /> */}
    {/* <Controlled /> */}
    {/* <Login /> */}

    {/* <Uncontroled /> */}

    <Registration />
    </>
  )
}

export default App
