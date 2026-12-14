import { Link } from "react-router";

export default function Home() {
  return (
    <section className="hero">
      <p className="subtitle">YOUR MOVIE COLLECTION</p>
      <h1>Movie Catalog</h1>
      <p>Discover your favorite movies.</p>

      <Link className="primary-button" to="/movies">
        View Movies
      </Link>
    </section>
  );
}
