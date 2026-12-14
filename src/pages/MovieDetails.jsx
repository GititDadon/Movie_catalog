import { useParams, useNavigate } from "react-router";
import { movies } from "../data/movies";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find(
    (movie) => movie.id === Number(id)
  );

  if (!movie) {
    return (
      <section className="panel">
        <h1>הסרט לא נמצא</h1>
        <button onClick={() => navigate("/movies")}>
          חזרה
        </button>
      </section>
    );
  }

  return (
    <section className="panel">
      <span className="movie-icon">🎬</span>
      <h1>{movie.title}</h1>
      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre}</p>

      <button onClick={() => navigate("/movies")}>
        חזרה
      </button>
    </section>
  );
}
