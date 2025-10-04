import { useState } from 'react'
import MovieList from './components/MovieList'
import './App.css'

function App() {
  // Sample movie data
  const [movies] = useState([
    {
      id: 1,
      title: "Inception",
      genre: "Sci-Fi, Action",
      rating: 8.8,
      isTrending: true,
      poster: "https://images.unsplash.com/photo-1489599809505-7ed0abfe5341?w=300&h=450&fit=crop",
      year: 2010
    },
    {
      id: 2,
      title: "The Shawshank Redemption",
      genre: "Drama",
      rating: 9.3,
      isTrending: false,
      poster: "https://images.unsplash.com/photo-1489599809505-7ed0abfe5341?w=300&h=450&fit=crop",
      year: 1994
    },
    {
      id: 3,
      title: "The Dark Knight",
      genre: "Action, Crime, Drama",
      rating: 9.0,
      isTrending: true,
      poster: "https://images.unsplash.com/photo-1489599809505-7ed0abfe5341?w=300&h=450&fit=crop",
      year: 2008
    },
    {
      id: 4,
      title: "Pulp Fiction",
      genre: "Crime, Drama",
      rating: 8.9,
      isTrending: false,
      poster: "https://images.unsplash.com/photo-1489599809505-7ed0abfe5341?w=300&h=450&fit=crop",
      year: 1994
    },
    {
      id: 5,
      title: "Forrest Gump",
      genre: "Drama, Romance",
      rating: 8.8,
      isTrending: true,
      poster: "https://images.unsplash.com/photo-1489599809505-7ed0abfe5341?w=300&h=450&fit=crop",
      year: 1994
    },
    {
      id: 6,
      title: "The Matrix",
      genre: "Action, Sci-Fi",
      rating: 8.7,
      isTrending: false,
      poster: "https://images.unsplash.com/photo-1489599809505-7ed0abfe5341?w=300&h=450&fit=crop",
      year: 1999
    },
    {
      id: 7,
      title: "Goodfellas",
      genre: "Biography, Crime, Drama",
      rating: 8.7,
      isTrending: false,
      poster: "https://images.unsplash.com/photo-1489599809505-7ed0abfe5341?w=300&h=450&fit=crop",
      year: 1990
    },
    {
      id: 8,
      title: "Interstellar",
      genre: "Adventure, Drama, Sci-Fi",
      rating: 8.6,
      isTrending: true,
      poster: "https://images.unsplash.com/photo-1489599809505-7ed0abfe5341?w=300&h=450&fit=crop",
      year: 2014
    }
  ])

  // Sample user reviews for children prop demonstration
  const userReviews = {
    1: "Mind-bending plot with stunning visuals!",
    2: "A masterpiece of hope and redemption.",
    3: "Heath Ledger's Joker is legendary!",
    4: "Quentin Tarantino at his best.",
    5: "Heartwarming story that never gets old.",
    6: "Revolutionary visual effects and story.",
    7: "Gripping crime saga masterpiece.",
    8: "Beautiful sci-fi with emotional depth."
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🎬 MovieFlix</h1>
          <p>Discover your next favorite movie</p>
        </div>
      </header>
      
      <main className="app-main">
        <div className="container">
          <MovieList 
            movies={movies} 
            userReviews={userReviews}
          />
        </div>
      </main>
      
      <footer className="app-footer">
        <p>&copy; 2025 MovieFlix. Like Netflix/HBO/Prime.</p>
      </footer>
    </div>
  )
}

export default App