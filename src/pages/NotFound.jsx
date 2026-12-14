import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="hero">
      <h1>404</h1>
      <p>Page not found</p>

      <Link className="primary-button" to="/">
        Back to Home
      </Link>
    </section>
  );
}
