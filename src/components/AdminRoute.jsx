
import { Navigate, useLocation, Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function AdminRoute({ children }) {
  const { user, loading, isAdmin, adminLoading } = useAuth();
  const location = useLocation();

  if (loading || adminLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Verifying admin access...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search + location.hash }} />;
  }

  if (!isAdmin) {
    return (
      <div className="container text-center py-5">
        <ShieldAlert size={70} color="#dc2626" />
        <h2 className="mt-3">Access Denied</h2>
        <p className="text-muted">You do not have admin permissions.</p>
        <Link to="/" className="btn cart-primary-btn">Back to Home</Link>
      </div>
    );
  }

  return children;
}

export default AdminRoute;
