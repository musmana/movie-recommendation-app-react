import './MovieCard.css'

const MovieCard = ({ 
  title, 
  genre, 
  rating, 
  isTrending, 
  poster, 
  year,
  children 
}) => {
  
  // Conditional styling for high ratings
  const ratingStyle = {
    color: rating >= 8.0 ? '#fbbf24' : '#9ca3af',
    fontWeight: rating >= 8.0 ? 'bold' : 'normal',
    fontSize: rating >= 8.0 ? '1.1rem' : '1rem'
  }

  // Render star rating
  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating / 2)
    const halfStar = rating % 2 >= 1
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star full">⭐</span>)
    }
    
    if (halfStar) {
      stars.push(<span key="half" className="star half">⭐</span>)
    }
    
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>)
    }
    
    return stars
  }

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={poster} alt={title} />
        
        {/* Trending Badge */}
        {isTrending && (
          <div className="badge trending">
            🔥 Trending
          </div>
        )}
        
        {/* Top Rated Badge */}
        {rating >= 8.5 && (
          <div className="badge top-rated">
            ⭐ Top Rated
          </div>
        )}
        
        {/* Year Badge */}
        <div className="badge year">
          {year}
        </div>
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        
        <div className="movie-genre">
          {genre}
        </div>
        
        <div className="movie-rating">
          <div className="stars">
            {renderStars(rating)}
          </div>
          <span className="rating-value" style={ratingStyle}>
            {rating}/10
          </span>
        </div>
        
        {/* Children prop content (user reviews) */}
        {children && (
          <div className="movie-children">
            {children}
          </div>
        )}
        
        <button className="watch-button">
          ▶ Watch Now
        </button>
      </div>
    </div>
  )
}

export default MovieCard