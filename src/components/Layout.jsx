import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "../auth";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <>
      <nav>
        <span className="logo">Movie Catalog</span>

        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/movies">Movies</NavLink>

        <div className="nav-right">
          {user ? (
            <>
              <span>Hello, {user.name}</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  );
}
