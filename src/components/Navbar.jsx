
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Utensils, ShoppingCart, UserCircle, User, Package, LogOut, LogIn, LayoutDashboard } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { cartCount } = useCart();
  const { user, loading, logout, isAdmin, adminLoading } = useAuth();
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
    <nav className="navbar navbar-expand-lg food-navbar sticky-top">
      <div className="container">
        <Link to="/" className="navbar-brand food-navbar-brand">
          <Utensils size={27} /> FoodExpress
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#foodNavbar" aria-controls="foodNavbar" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="foodNavbar">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item"><NavLink to="/" end className="nav-link">Home</NavLink></li>
            <li className="nav-item"><NavLink to="/menu" className="nav-link">Menu</NavLink></li>
            <li className="nav-item"><NavLink to="/orders" className="nav-link">My Orders</NavLink></li>
          </ul>
          <div className="d-flex align-items-center gap-3 py-2">
            <Link to="/cart" className="food-nav-cart" aria-label={`Shopping cart, ${cartCount} items`}>
              <ShoppingCart size={24} />
              <span className="food-cart-count">{cartCount}</span>
            </Link>
            {!loading && (user ? (
              <div className="dropdown">
                <button className="btn user-dropdown-btn dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <UserCircle size={23} />
                  <span>{user.displayName?.trim().split(/\s+/)[0] || "Account"}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end user-dropdown-menu">
                  <li>
                    <div className="dropdown-header">
                      <strong>{user.displayName || (isAdmin ? "Admin" : "Customer")}</strong>
                      <small className="d-block text-muted text-break">{user.email}</small>
                    </div>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  {!adminLoading && isAdmin && (
                    <li><Link to="/admin" className="dropdown-item"><LayoutDashboard size={17} /> Admin Dashboard</Link></li>
                  )}
                  <li><Link to="/profile" className="dropdown-item"><User size={17} /> My Profile</Link></li>
                  <li><Link to="/orders" className="dropdown-item"><Package size={17} /> My Orders</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger" onClick={handleLogout}><LogOut size={17} /> Logout</button></li>
                </ul>
              </div>
            ) : (
              <Link to="/login" className="btn food-nav-login"><LogIn size={18} /> Login</Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
