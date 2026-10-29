import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Counter from './components/Counter';
// import MoviesContext from './context/MovieContext'

function App() {
  const movies = [
    { id: 1, title: "Inception", year: 2010 },
    { id: 2, title: "Interstellar", year: 2014 },
    { id: 3, title: "The Dark Knight", year: 2008 },
    { id: 4, title: "Avatar", year: 2009 },
    { id: 5, title: "Avengers: Endgame", year: 2019 },
  ];

  return (
    <>
      <Navbar />
      {/* <MoviesContext.Provider value={movies}>
        <Home />
      </MoviesContext.Provider> */}
      <Counter />
    </>
  )
}

export default App
