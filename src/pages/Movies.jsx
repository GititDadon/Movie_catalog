import { Link, useSearchParams } from "react-router";
import { movies } from "../data/movies";

export default function Movies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  const genres = ["sci-fi", "animation", "drama"];

  const filteredMovies = genre
    ? movies.filter((movie) => movie.genre === genre)
    : movies;

  return (
    <section>
      <h1>Movies</h1>

      <div className="filters">
        <button
          className={!genre ? "selected" : ""}
          onClick={() => setSearchParams({})}
        >
          הכל
        </button>

        {genres.map((item) => (
          <button
            key={item}
            className={genre === item ? "selected" : ""}
            onClick={() => setSearchParams({ genre: item })}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="subtitle">
        {filteredMovies.length} movies found
      </p>

      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <Link
            className="movie-card"
            key={movie.id}
            to={`/movies/${movie.id}`}
          >
            <span className="movie-icon">🎬</span>
            <h2>{movie.title}</h2>
            <p>{movie.year}</p>
            <span className="genre">{movie.genre}</span>
          </Link>
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <p>No movies found.</p>
      )}
    </section>
  );
}
