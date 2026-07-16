import { useState } from 'react'
import '../styles/MovieCard.css'

function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} className="movie-poster" />

      <div className="movie-info">
        <h2 className="movie-title">{movie.title}</h2>

        <div className="movie-meta">
          <span className="movie-year">{movie.year}</span>
          <span className="movie-rating">⭐ {movie.rating}</span>
        </div>

        <div className="movie-meta">
          <span className="movie-genre">{movie.genre}</span>
          <span className="movie-duration">{movie.duration}</span>
        </div>

        <span className="movie-language">{movie.language}</span>

        {showDetails && (
          <p className="movie-description">{movie.description}</p>
        )}

        <div className="card-buttons">
          <button
            className={isFavorite ? "favorite-btn active" : "favorite-btn"}
            onClick={() => setIsFavorite(!isFavorite)}
          >
            {isFavorite ? "♥ Favorited" : "♡ Favorite"}
          </button>

          <button
            className="details-btn"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? "Hide Details" : "View Details"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
