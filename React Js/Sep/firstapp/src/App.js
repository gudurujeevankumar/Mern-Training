import React from 'react'
import Card from './components/Card'
import Button from './components/Button'

function App() {
  let f1 = { img: 'image.png', title: 'Image with absolute path' , desc : 'Description'}
  return (
    <>
      <section className='container-fluid'>
        <div className='row mt-3'>
          <Card fl = {f1}/>
          <Card fl = {f1}/>
          <Card fl = {f1}/>
          <Card fl = {f1}/>
        </div>
      </section>

      <Button color='warning'>
        Buy Now
      </Button>

      <Button color='danger'>
        Delete
      </Button>

      <Button>
        Add to wish list
      </Button>
    </>
  )
}

export default App
