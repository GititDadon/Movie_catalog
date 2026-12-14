const API_URL = "http://localhost:3001/movies";

export async function getMovies() {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  return res.json();
}

export async function getMovie(id) {
  const res = await fetch(`${API_URL}/${id}`);

  if (!res.ok) {
    throw new Error("Movie not found");
  }

  return res.json();
}

export async function createMovie(movie) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movie),
  });

  if (!res.ok) {
    throw new Error("Failed to create movie");
  }

  return res.json();
}

export async function deleteMovie(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete movie");
  }

  return id;
}
