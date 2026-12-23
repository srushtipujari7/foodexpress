import { Link, useNavigate } from "react-router-dom";
import { User, Mail, CalendarDays, ShieldCheck, Package, LogOut, UserCircle, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";
function Profile() {
  const { user, logout, isAdmin, adminLoading } = useAuth();
  const navigate = useNavigate();
  const role = adminLoading ? "Loading..." : isAdmin ? "Admin" : "Customer";
  const joinedDate = user?.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString("en-IN", {
        day: "numeric", month: "long", year: "numeric",
      })
    : "Not available";
  async function handleLogout() {
    try {
      await logout();
      navigate("/", { replace: true });
    } catch {
      alert("Unable to logout. Please try again.");
    }
  }
  return (
    <section className="auth-page py-5">
      <div className="container">
        <div className="profile-card">
          <div className="profile-header text-center">
            <div className="profile-avatar">
              <UserCircle size={55} />
            </div>
            <h2>{user?.displayName || (isAdmin ? "Admin" : "Customer")}</h2>
            <p className="text-muted">FoodExpress {role}</p>
          </div>
          <hr />
          <div className="profile-info-row">
            <div className="profile-info-icon"><User size={22} /></div>
            <div>
              <small>Name</small>
              <h6>{user?.displayName || (isAdmin ? "Admin" : "Customer")}</h6>
            </div>
          </div>
          <div className="profile-info-row">
            <div className="profile-info-icon"><Mail size={22} /></div>
            <div>
              <small>Email Address</small>
              <h6>{user?.email}</h6>
            </div>
          </div>
          <div className="profile-info-row">
            <div className="profile-info-icon"><ShieldCheck size={22} /></div>
            <div>
              <small>Account Type</small>
              <h6>{role}</h6>
            </div>
          </div>
          <div className="profile-info-row">
            <div className="profile-info-icon"><CalendarDays size={22} /></div>
            <div>
              <small>Member Since</small>
              <h6>{joinedDate}</h6>
            </div>
          </div>
          <hr />
          {!adminLoading && isAdmin && (
            <Link to="/admin" className="btn auth-submit-btn w-100 mb-3">
              <LayoutDashboard size={19} /> Admin Dashboard
            </Link>
          )}
          <Link to="/orders" className="btn auth-submit-btn w-100 mb-3">
            <Package size={19} /> My Orders
          </Link>
          <button className="btn btn-outline-danger profile-logout-btn w-100" onClick={handleLogout}>
            <LogOut size={19} /> Logout
          </button>
        </div>
      </div>
    </section>
  );
}
export default Profile;
