import MovieCard from './MovieCard'
import './MovieList.css'

const MovieList = ({ movies, userReviews }) => {
  // Conditional rendering for no movies
  if (!movies || movies.length === 0) {
    return (
      <div className="no-movies">
        <h2>No Movies Found</h2>
        <p>Try adjusting your search or filters.</p>
      </div>
    )
  }

  return (
    <div className="movie-list">
      <div className="movie-list-header">
        <h2>Recommended Movies</h2>
        <p className="movie-count">{movies.length} movies available</p>
      </div>
      
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard
            key={movie.id}
            title={movie.title}
            genre={movie.genre}
            rating={movie.rating}
            isTrending={movie.isTrending}
            poster={movie.poster}
            year={movie.year}
          >
            <div className="user-review">
              <strong>User Review:</strong> {userReviews[movie.id]}
            </div>
          </MovieCard>
        ))}
      </div>
    </div>
  )
}

export default MovieList