
import { NavLink, Link, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Utensils, Package, Globe, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate("/", { replace: true });
    } catch {
      alert("Unable to logout. Please try again.");
    }
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <ShieldCheck size={28} />
          <div>
            <h5>FoodExpress</h5>
            <small>Admin Panel</small>
          </div>
        </div>
        <nav className="admin-nav">
          <NavLink to="/admin" end><LayoutDashboard size={20} /> Dashboard</NavLink>
          <NavLink to="/admin/foods"><Utensils size={20} /> Manage Foods</NavLink>
          <NavLink to="/admin/orders"><Package size={20} /> Manage Orders</NavLink>
          <Link to="/"><Globe size={20} /> View Website</Link>
          <button type="button" onClick={handleLogout}><LogOut size={20} /> Logout</button>
        </nav>
      </aside>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;
