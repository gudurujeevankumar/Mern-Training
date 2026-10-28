import React from 'react'

function MovieList({data}) {
  return (
    <>
      <h5>Movie: {data.title}</h5>
      <h6>Year: {data.year}</h6>
    </>
  )
}

export default MovieList
