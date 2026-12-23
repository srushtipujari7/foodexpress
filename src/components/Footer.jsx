
import { Link } from "react-router-dom";
import { Utensils, Mail, Clock } from "lucide-react";

function Footer() {
  return (
    <footer className="food-footer bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h4 className="d-flex align-items-center gap-2" style={{ color: "#f97316" }}>
              <Utensils size={26} /> FoodExpress
            </h4>
            <p className="text-white-50 mt-3">
              Enjoy delicious food delivered fresh to your doorstep. Order your favourite meals anytime.
            </p>
          </div>
          <div className="col-lg-2 col-md-6">
            <h5>Quick Links</h5>
            <ul className="list-unstyled mt-3">
              <li className="mb-2"><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
              <li className="mb-2"><Link to="/menu" className="text-white-50 text-decoration-none">Menu</Link></li>
              <li className="mb-2"><Link to="/cart" className="text-white-50 text-decoration-none">My Cart</Link></li>
              <li className="mb-2"><Link to="/orders" className="text-white-50 text-decoration-none">My Orders</Link></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5>Our Menu</h5>
            <ul className="list-unstyled mt-3">
              {["Pizza", "Burger", "Biryani", "Chinese", "Desserts"].map((category) => (
                <li className="mb-2" key={category}>
                  <Link to={`/menu?category=${encodeURIComponent(category)}`} className="text-white-50 text-decoration-none">{category}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5>Customer Support</h5>
            <p className="d-flex align-items-center gap-2 text-white-50 mt-3">
              <Mail size={18} /> Contact your restaurant
            </p>
            <p className="d-flex align-items-center gap-2 text-white-50">
              <Clock size={18} /> Order Online
            </p>
          </div>
        </div>
        <hr className="border-secondary" />
        <div className="text-center text-white-50">
          <small>© {new Date().getFullYear()} FoodExpress. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
