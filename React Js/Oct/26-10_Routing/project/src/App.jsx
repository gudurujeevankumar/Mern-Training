import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Login from './components/Login'
import Register from './components/Register'
import './index.css'
import Navbar from './components/Navbar'
import NotFound from './components/NotFound'
import Profile from './components/Profile'
import Dashboard from './components/Dashboard'
import Products from './components/Products'
import Productdetails from './components/Productdetails'


const App = () => {
  return (
    <>
      <BrowserRouter >
      <Navbar />
        <Routes>
          <Route path='/' element ={<Home />}/>
          <Route path='/about' element ={<About />}>
              <Route path='profile' element ={<Profile />}></Route>
              <Route path='dashboard' element = {<Dashboard />}></Route>
          </ Route>
          <Route path='/login' element ={<Login />}/>
          <Route path='/register' element ={<Register />}/>
          <Route path='/products' element ={<Products />}>
            <Route path=':id' element = {<Productdetails />}></Route>
          </ Route>
          <Route path='*' element={<NotFound />}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
