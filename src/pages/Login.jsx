import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../auth";

export default function Login() {
  const [name, setName] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) return;

    const from = location.state?.from;

    const destination = from
      ? from.pathname + from.search + from.hash
      : "/movies";

    login(name.trim());
    navigate(destination, { replace: true });
  }

  return (
    <section className="panel login-panel">
      <h1>Login</h1>
      <p>Sign in to view the movie catalog.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>

        <input
          id="name"
          type="text"
          placeholder="הכניסי שם"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <button type="submit" className="selected">
          התחבר
        </button>
      </form>
    </section>
  );
}
