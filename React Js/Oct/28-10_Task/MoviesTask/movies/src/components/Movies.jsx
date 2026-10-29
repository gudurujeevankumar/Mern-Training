
import MoviesContext from '../context/MovieContext'
import MovieList from './MovieList'

function Movies() {
  let movies = useContext(MoviesContext)
  return (
    <>
      {
        movies.map(movie =>
          <MovieList data={movie} key={movie.id} />
        )
      }
    </>
  )
}

export default Movies
