import React from 'react'
import Navbar from './components/Navbar'
import sunflowerimg from './asserts/sunflower.png'

function App() {
  return (
    <div>
      <Navbar />
      <section className='container-fluid'>
        <div className="row m-3">
          <div className="col-3">
            <div className="card">
              <div className="card-header text-center">
                <h3>Image with absolute path</h3>
              </div>
              <div className="card-body">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5OczqPkmsBBoFe2UyumHaIbZtaFLb_m_5xX5vVeJYrQ&s=10"
                  alt="" className='img-fluid' />
              </div>
              <div className="card-footer">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, iusto?</p>
              </div>
            </div>
          </div>

          <div className="col-3">
            <div className="card">
              <div className="card-header text-center">
                <h2>From public folder</h2>
              </div>
              <div className="card-body">
                <img src="image.png" alt="" className='img-fluid'/>
              </div>
              <div className="card-footer">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, iusto?</p>
              </div>
            </div>
          </div>

          <div className="col-3">
            <div className="card">
              <div className="card-header text-center">
                <h2>From src/assert by using require()</h2>
              </div>
              <div className="card-body">
                <img src={require('./asserts/bmw.png')} alt="" className='img-fluid'/>
              </div>
              <div className="card-footer">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, iusto?</p>
              </div>
            </div>
          </div>

          <div className="col-3">
            <div className="card">
              <div className="card-header text-center">
                <h2>By importing</h2>
              </div>
              <div className="card-body">
                <img src={sunflowerimg} alt="" className='img-fluid'/>
              </div>
              <div className="card-footer">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero, iusto?</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}

export default App
