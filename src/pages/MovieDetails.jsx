import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovie } from "../api";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: movie,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["movies", id],
    queryFn: () => getMovie(id),
    retry: false,
  });

  if (isPending) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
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
