import { useState } from "react";
import { Link, useSearchParams } from "react-router";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getMovies,
  createMovie,
  deleteMovie,
} from "../api";

export default function Movies() {
  const queryClient = useQueryClient();

  const [searchParams, setSearchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [newGenre, setNewGenre] = useState("sci-fi");

  const genres = ["sci-fi", "animation", "drama"];

  const {
    data: movies = [],
    isPending,
    isError,
    error,
    isFetching,
  } = useQuery({
    queryKey: ["movies"],
    queryFn: getMovies,
    staleTime: 60_000,
  });

  const createMutation = useMutation({
    mutationFn: createMovie,

    onSuccess: async () => {
      setTitle("");
      setYear("");
      setNewGenre("sci-fi");

      await queryClient.invalidateQueries({
        queryKey: ["movies"],
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteMovie,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["movies"],
      });
    },
  });

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !year) return;

    createMutation.mutate({
      title: title.trim(),
      year: Number(year),
      genre: newGenre,
    });
  }

  if (isPending) {
    return <h2>Loading...</h2>;
  }

  if (isError) {
    return <p className="error">{error.message}</p>;
  }

  const filteredMovies = genre
    ? movies.filter((movie) => movie.genre === genre)
    : movies;

  return (
    <section>
      <h1>Movies</h1>

      <div className="add-movie-panel">
        <h2>Add a new movie</h2>

        <form onSubmit={handleSubmit}>
          <div className="movie-form-fields">
            <label>
              Title

              <input
                type="text"
                placeholder="Movie name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>

            <label>
              Year

              <input
                type="number"
                placeholder="2026"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                min="1888"
                max="2100"
                required
              />
            </label>

            <label>
              Genre

              <select
                value={newGenre}
                onChange={(e) => setNewGenre(e.target.value)}
              >
                {genres.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="selected"
            disabled={createMutation.isPending}
          >
            {createMutation.isPending
              ? "Saving..."
              : "Add Movie"}
          </button>

          {createMutation.isError && (
            <p className="error">
              {createMutation.error.message}
            </p>
          )}

          {createMutation.isSuccess && (
            <p className="success">
              Movie added successfully!
            </p>
          )}
        </form>
      </div>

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
        {isFetching && " — Updating..."}
      </p>

      {deleteMutation.isError && (
        <p className="error">
          {deleteMutation.error.message}
        </p>
      )}

      <div className="movie-grid">
        {filteredMovies.map((movie) => (
          <article className="movie-card" key={movie.id}>
            <Link
              className="movie-link"
              to={`/movies/${movie.id}`}
            >
              <span className="movie-icon">🎬</span>
              <h2>{movie.title}</h2>
              <p>{movie.year}</p>
              <span className="genre">{movie.genre}</span>
            </Link>

            <button
              className="delete-button"
              disabled={deleteMutation.isPending}
              onClick={() => deleteMutation.mutate(movie.id)}
            >
              {deleteMutation.isPending &&
              deleteMutation.variables === movie.id
                ? "Deleting..."
                : "Delete"}
            </button>
          </article>
        ))}
      </div>

      {filteredMovies.length === 0 && (
        <p>No movies found.</p>
      )}
    </section>
  );
}
