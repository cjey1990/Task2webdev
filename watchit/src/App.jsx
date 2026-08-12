// Import useState hook to manage state in React
import { useState } from "react";
import "./App.css";
// Import custom components from watchModal.jsx
import { Header, MovieCard, WatchModal } from "./file.jsx";

// Import images
import barbie from "./assets/barbie.jpg";
import hiddenFigures from "./assets/hidden-figures.jpg";
import hook from "./assets/hook.jpg";
import laLaLand from "./assets/la-la-land.jpg";
import palmSprings from "./assets/palm-springs.jpg";
import rogerRabbit from "./assets/who-framed-roger-rabbit.jpg";

// Movies array — added `year` for display
const movies = [
  {
    id: 1,
    title: "Who Framed Roger Rabbit",
    year: 1988,
    image: rogerRabbit,
    description:
      "In a world where cartoons and humans coexist, a detective must solve a zany, high-stakes mystery. Packed with wild humour, groundbreaking animation, and noir twists.",
  },
  {
    id: 2,
    title: "Hook",
    year: 1991,
    image: hook,
    description:
      "Rediscover Neverland in this thrilling twist on Peter Pan! Robin Williams stars as a grown-up Peter, who must rescue his children from Captain Hook.",
  },
  {
    id: 3,
    title: "La La Land",
    year: 2016,
    image: laLaLand,
    description:
      "Love, dreams, and the magic of LA take centre stage in this musical masterpiece. Two starry-eyed artists navigate passion and ambition.",
  },
  {
    id: 4,
    title: "Hidden Figures",
    year: 2016,
    image: hiddenFigures,
    description:
      "Three unsung heroes of NASA's space race take the spotlight in this inspiring true story. Battling discrimination and defying the odds.",
  },
  {
    id: 5,
    title: "Palm Springs",
    year: 2020,
    image: palmSprings,
    description:
      "A never-ending wedding day turns into an unforgettable time-loop romance! Stuck in the same day, two strangers find love and meaning.",
  },
  {
    id: 6,
    title: "Barbie",
    year: 2023,
    image: barbie,
    description:
      "Step into the dazzling world of Barbie as she embarks on an unexpected journey from her perfect doll life to the real world. Filled with humour and heart.",
  },
];

// Main App component
function App() {
  // State to store currently selected movie (for modal), null = closed
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Function: open modal and set chosen movie
  const openMovie = (movie) => setSelectedMovie(movie);
  // Function: close modal by resetting selected movie to null
  const closeMovie = () => setSelectedMovie(null);

  // Split movies: first one full-width, rest 2-column
  const firstMovie = movies[0];
  const restMovies = movies.slice(1);

  return (
    <>
      <Header />

      {/* Main content area with container */}
      <main className="container">
        {/* First movie: full width */}
        <div className="movie-row full-width">
          <MovieCard movie={firstMovie} onWatch={openMovie} />
        </div>

        {/* Remaining movies: 2-column grid */}
        <div className="movie-grid">
          {restMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onWatch={openMovie} />
          ))}
        </div>
      </main>

      {selectedMovie && (
        <WatchModal movie={selectedMovie} onClose={closeMovie} />
      )}
    </>
  );
}

export default App;