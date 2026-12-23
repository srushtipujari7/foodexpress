
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (user) {
    const from = location.state?.from;
    const redirectPath = typeof from === "string" &&
      from.startsWith("/") &&
      !from.startsWith("//") &&
      !from.includes("\\") &&
      !/^\/(login|signup)(\/|$|\?|#)/i.test(from)
      ? from : "/";

    return <Navigate to={redirectPath} replace />;
  }

  return children;
}

export default GuestRoute;
