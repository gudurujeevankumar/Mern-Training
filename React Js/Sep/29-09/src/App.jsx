import React from 'react'
import Card from './components/Card'
import Button from './components/Button'
import bmw from './assets/bmw.png'
import Greet from './components/Greet'

function App() {
  let f1 = { img: 'image.png', title: 'Image with absolute path', desc: 'Tractor' }
  let f2 = { img: bmw, title: 'Image with absolute path', desc: 'BMW' }
  return (
    <>
      <section className='container-fluid'>
        <div className='row mt-3'>
          <Card fl={f1} />
          <Card fl={f2} />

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

      <Greet></Greet>
    </>
  )
}

export default App
