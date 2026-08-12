// Import useEffect hook to handle side effects (e.g., event listeners)
import { useEffect } from 'react';

// Header component: site logo + navigation links + search button
export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Site logo link to top of page */}
        <a className="logo" href="#top">watch.it</a>
        {/* Main navigation menu */}
        <nav className="main-nav">
          <a href="#action">Action</a>
          <a href="#comedy">Comedy</a>
          <a href="#romance">Romance</a>
          <a href="#drama">Drama</a>
        </nav>
        {/* Search button */}
        <button className="search-button">SEARCH</button>
      </div>
    </header>
  );
}

// MovieCard component: displays one movie poster, info, and watch button
export function MovieCard({ movie, onWatch }) {
  return (
    <article className="movie-card">
      <img src={movie.image} alt={`${movie.title} poster`} className="movie-poster" />
      <div className="movie-info">
        <h3>{movie.title} ({movie.year})</h3>
        <p>{movie.description}</p>
        <button className="watch-button" onClick={() => onWatch(movie)}>
          WATCH NOW
        </button>
      </div>
    </article>
  );
}

export function WatchModal({ movie, onClose }) {
  useEffect(() => {
    const closeOnEscape = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  if (!movie) return null;

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <section className="watch-modal">
        <h2>Now playing: {movie.title}</h2>
        <p>This is a demonstration for the fictional watch.it streaming service.</p>
        <button onClick={onClose}>Close</button>
      </section>
    </div>
  );
}