import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth";

export default function PublicOnlyRoute() {
  const { user } = useAuth();
  const location = useLocation();
  const from = location.state?.from;

  const destination = from
    ? from.pathname + from.search + from.hash
    : "/movies";

  if (user) {
    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}
