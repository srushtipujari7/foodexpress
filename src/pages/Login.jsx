import { useState } from "react";
import { Link, useNavigate, useLocation, } from "react-router-dom";
import { Utensils, Mail, Lock, Eye, EyeOff, LogIn, } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getAuthErrorMessage } from "../services/authService";
function Login() {
  const { login, forgotPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resetting, setResetting] = useState(false);
  // Login
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }
    try {
      setSubmitting(true);
      await login(email.trim(), password);
      const redirectPath =
        location.state?.from || "/";
      navigate(redirectPath, { replace: true });
    } catch (error) {
      setError(getAuthErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }
  // Forgot password
  async function handleForgotPassword() {
    setError("");
    setSuccess("");
    if (!email.trim()) {
      setError("Please enter your email address first.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    try {
      setResetting(true);
      await forgotPassword(email.trim());
      setSuccess(
        "If an account exists, a password reset email will be sent."
      );
    } catch (error) {
      setError(getAuthErrorMessage(error));
    } finally {
      setResetting(false);
    }
  }
  return (
    <section className="auth-page py-5">
      <div className="container">
        <div className="auth-card">
          <div className="auth-header text-center">
            <div className="auth-logo">
              <Utensils size={32} />
            </div>
            <h3 className="auth-brand">
              FoodExpress
            </h3>
            <h2>Welcome Back!</h2>
            <p className="text-muted">
              Login to enjoy your favourite food.
            </p>
          </div>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          {success && (
            <div className="alert alert-success" role="status">
              {success}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-3">
              <label htmlFor="login-email" className="form-label" >
                Email Address
              </label>
              <div className="auth-input-group">
                <Mail size={19} />
                <input
                  id="login-email"
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError("");
                    setSuccess("");
                  }}
                  autoComplete="email"
                  required
                />
              </div>
            </div>
            {/* Password */}
            <div className="mb-3">
              <label htmlFor="login-password" className="form-label" >
                Password
              </label>
              <div className="auth-input-group">
                <Lock size={19} />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  autoComplete="current-password"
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
            </div>
            {/* Forgot password */}
            <div className="text-end mb-4">
              <button type="button" className="forgot-password-btn" onClick={handleForgotPassword} disabled={resetting || submitting} >
                {resetting
                  ? "Sending..."
                  : "Forgot Password?"}
              </button>
            </div>
            {/* Login button */}
            <button type="submit" className="btn auth-submit-btn w-100" disabled={submitting || resetting} >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm" aria-hidden="true" />
                  Logging in...
                </>
              ) : (
                <>
                  <LogIn size={19} />
                  Login
                </>
              )}
            </button>
          </form>
          <p className="auth-footer text-center mt-4 mb-0">
            Don't have an account?{" "}
            <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
export default Login;
