import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, IndianRupee, Utensils, Clock, Package, RefreshCw, } from "lucide-react";
import { getAllFoods, getAllOrders, } from "../../services/adminService";
function AdminDashboard() {
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function fetchDashboard() {
    try {
      setLoading(true);
      setError("");
      const [foodData, orderData] =
        await Promise.all([
          getAllFoods(),
          getAllOrders(),
        ]);
      setFoods(foodData);
      setOrders(orderData);
    } catch {
      setError("Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let active = true;
    Promise.all([getAllFoods(), getAllOrders()])
      .then(([foodData, orderData]) => {
        if (active) { setFoods(foodData); setOrders(orderData); }
      })
      .catch(() => { if (active) setError("Unable to load dashboard."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const revenue = orders
    .filter(
      (order) =>
        order.status === "Delivered" &&
        order.paymentStatus === "Paid"
    )
    .reduce(
      (total, order) => total + order.totalAmount,
      0
    );
  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;
  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "#f97316",
    },
    {
      title: "Collected Revenue",
      value: `₹${revenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "#16a34a",
    },
    {
      title: "Food Items",
      value: foods.length,
      icon: Utensils,
      color: "#2563eb",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: Clock,
      color: "#d97706",
    },
  ];
  const statuses = [
    "Pending",
    "Confirmed",
    "Preparing",
    "Out for Delivery",
    "Delivered",
    "Cancelled",
  ];
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p className="text-muted">
            Welcome to FoodExpress Admin Panel.
          </p>
        </div>
        <button className="btn refresh-orders-btn" onClick={fetchDashboard} disabled={loading} >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" />
        </div>
      ) : error ? (
        <div className="alert alert-danger">
          {error}
        </div>
      ) : (
        <>
          <div className="row g-3 mb-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div className="col-sm-6 col-xl-3" key={stat.title} >
                  <div className="admin-stat-card">
                    <div
                      className="admin-stat-icon"
                      style={{
                        color: stat.color,
                        backgroundColor: `${stat.color}15`,
                      }}
                    >
                      <Icon size={26} />
                    </div>
                    <p>{stat.title}</p>
                    <h3>{stat.value}</h3>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="admin-panel mb-4">
            <h4>Order Overview</h4>
            {statuses.map((status) => {
              const count = orders.filter(
                (order) => order.status === status
              ).length;
              const percentage = orders.length
                ? (count / orders.length) * 100
                : 0;
              return (
                <div className="mb-3" key={status}>
                  <div className="d-flex justify-content-between mb-2">
                    <span>{status}</span>
                    <strong>{count}</strong>
                  </div>
                  <div className="progress" style={{ height: "10px" }} >
                    <div
                      className="progress-bar"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: "#f97316",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="admin-panel">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
              <h4 className="mb-0">Recent Orders</h4>
              <Link to="/admin/orders">
                View All
              </Link>
            </div>
            {orders.length === 0 ? (
              <p className="text-muted">
                No orders available.
              </p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((order) => (
                      <tr key={order.id}>
                        <td>
                          <Package size={16} className="me-2" />
                          #{order.id.slice(-8).toUpperCase()}
                        </td>
                        <td>{order.customerName}</td>
                        <td>₹{order.totalAmount}</td>
                        <td>
                          <span
                            className={`order-status status-${order.status.toLowerCase().replace(/\s+/g, "-")}`}
                          >
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
}
export default AdminDashboard;
