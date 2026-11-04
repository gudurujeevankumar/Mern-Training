import React, { lazy, Suspense } from 'react'
import {BrowserRouter,Routes,Route,} from "react-router-dom";

function App() {
  let HomeLazy = lazy(() => import('./components/Lazy_Loading/Home'))
  let AboutLazy =lazy(() => import('./components/Lazy_Loading/About'))
  let ProductsLazy =lazy(() => import('./components/Lazy_Loading/Products'))
  return (
    <>
      {/* <Datahandeling /> */}


      <Suspense fallback={<h1>Loding please wait....!!</h1>}>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<HomeLazy/>}></Route>
            <Route path='/about' element={<AboutLazy/>}></Route>
            <Route path='/products' element={<ProductsLazy/>}></Route>
          </Routes>
        </BrowserRouter>
      </Suspense>
    </>
  )
}

export default App
