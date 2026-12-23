import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Utensils, User, Mail, Lock, Eye, EyeOff, UserPlus, } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getAuthErrorMessage } from "../services/authService";
function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  // Handle input changes
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
    setError("");
  }
  // Handle signup
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const { name, email, password } = formData;
    // Form validation
    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (name.trim().length < 2) {
      setError("Please enter a valid name.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    try {
      setSubmitting(true);
      await signup(
        name.trim(),
        email.trim(),
        password
      );
      alert("Account created successfully!");
      navigate("/", { replace: true });
    } catch (error) {
      setError(getAuthErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <section className="auth-page py-5">
      <div className="container">
        <div className="auth-card">
          {/* Heading */}
          <div className="auth-header text-center">
            <div className="auth-logo">
              <Utensils size={32} />
            </div>
            <h3 className="auth-brand">
              FoodExpress
            </h3>
            <h2>Create Account</h2>
            <p className="text-muted">
              Join us and enjoy your favourite food!
            </p>
          </div>
          {/* Error message */}
          {error && (
            <div className="alert alert-danger" role="alert" >
              {error}
            </div>
          )}
          {/* Signup form */}
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label htmlFor="signup-name" className="form-label" >
                Name
              </label>
              <div className="auth-input-group">
                <User size={19} />
                <input id="signup-name" type="text" name="name" className="form-control" placeholder="Enter your name" value={formData.name} onChange={handleChange} autoComplete="name" required />
              </div>
            </div>
            {/* Email */}
            <div className="mb-3">
              <label htmlFor="signup-email" className="form-label" >
                Email Address
              </label>
              <div className="auth-input-group">
                <Mail size={19} />
                <input id="signup-email" type="email" name="email" className="form-control" placeholder="Enter your email" value={formData.email} onChange={handleChange} autoComplete="email" required />
              </div>
            </div>
            {/* Password */}
            <div className="mb-4">
              <label htmlFor="signup-password" className="form-label" >
                Password
              </label>
              <div className="auth-input-group">
                <Lock size={19} />
                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-control"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
                <button type="button" className="password-toggle" aria-label={ showPassword ? "Hide password" : "Show password" } onClick={() => setShowPassword(!showPassword) } >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
              <small className="text-muted">
                Must be at least 6 characters.
              </small>
            </div>
            {/* Signup button */}
            <button type="submit" className="btn auth-submit-btn w-100" disabled={submitting} >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm" aria-hidden="true" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus size={19} />
                  Create Account
                </>
              )}
            </button>
          </form>
          {/* Login link */}
          <p className="auth-footer text-center mt-4 mb-0">
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
export default Signup;
