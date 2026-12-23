
import { Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderSuccess from "./pages/OrderSuccess";

import AdminRoute from "./components/AdminRoute";
import AdminLayout from "./components/AdminLayout";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageFoods from "./pages/admin/ManageFoods";
import ManageOrders from "./pages/admin/ManageOrders";

import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>

    <Toaster position="top-right" toastOptions={{
  duration: 2000,
  style: {
    borderRadius: "10px",
    background: "#fff",
    color: "#1f2937",
    fontSize: "14px",
    padding: "14px"
  },
  success: {
    iconTheme: { primary: "#16a34a", secondary: "#fff" }
  }
}} />
      <Navbar />

      <main>
        <Routes>

          {/* Public Routes */}

          <Route path="/" element={<Home />} />

          <Route path="/menu" element={<Menu />} />

          <Route path="/cart" element={<Cart />} />

          {/* Guest Routes */}

          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />

          <Route
            path="/signup"
            element={
              <GuestRoute>
                <Signup />
              </GuestRoute>
            }
          />

          {/* Protected Routes */}

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order-success/:orderId"
            element={
              <ProtectedRoute>
                <OrderSuccess />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}

<Route
  path="/admin"
  element={
    <AdminRoute>
      <AdminLayout />
    </AdminRoute>
  }
>
  <Route index element={<AdminDashboard />} />

  <Route path="foods" element={<ManageFoods />} />

  <Route path="orders" element={<ManageOrders />} />
</Route>

          {/* 404 Page */}

          <Route
            path="*"
            element={
              <section className="container text-center py-5">
                <h1>404 - Page Not Found</h1>

                <p className="text-muted">
                  The requested page does not exist.
                </p>

                <Link to="/" className="btn cart-primary-btn">
                  Back to Home
                </Link>
              </section>
            }
          />

        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
