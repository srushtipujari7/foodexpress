import { useEffect, useState } from "react";
import { Package, RefreshCw, MapPin, Phone, Mail, } from "lucide-react";
import { getAllOrders, updateOrderStatus, updatePaymentStatus, } from "../../services/adminService";
const statuses = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];
function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  async function fetchOrders() {
    try {
      setLoading(true);
      const data = await getAllOrders();
      setOrders(data);
    } catch {
      setError("Unable to load orders.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let active = true;
    getAllOrders()
      .then(data => { if (active) setOrders(data); })
      .catch(() => { if (active) setError("Unable to load orders."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  async function handleStatusChange(id, status) {
    try {
      setUpdating(id);
      setError("");
      setSuccess("");
      await updateOrderStatus(id, status);
      setSuccess("Order status updated.");
      await fetchOrders();
    } catch {
      setError("Unable to update order status.");
    } finally {
      setUpdating(null);
    }
  }
  async function handlePaymentChange(id, paymentStatus) {
    try {
      setUpdating(id);
      setError("");
      setSuccess("");
      await updatePaymentStatus(id, paymentStatus);
      setSuccess("Payment status updated.");
      await fetchOrders();
    } catch {
      setError("Unable to update payment status.");
    } finally {
      setUpdating(null);
    }
  }
  const filteredOrders = orders.filter(
    (order) =>
      filter === "All" || order.status === filter
  );
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <h1>Manage Orders</h1>
          <p className="text-muted">
            View and manage customer orders.
          </p>
        </div>
        <button className="btn refresh-orders-btn" onClick={fetchOrders} disabled={loading || updating !== null} >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}
      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}
      <div className="admin-panel mb-4">
        <label className="form-label">
          Filter by Status
        </label>
        <select className="form-select" value={filter} onChange={(event) => setFilter(event.target.value) } >
          <option>All</option>
          {statuses.map((status) => (
            <option key={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" />
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="admin-panel text-center py-5">
          <Package size={55} color="#f97316" />
          <h4 className="mt-3">
            No orders found
          </h4>
        </div>
      ) : (
        filteredOrders.map((order) => (
          <div className="admin-panel mb-4" key={order.id} >
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
              <div>
                <h5>
                  Order #{order.id.slice(-8).toUpperCase()}
                </h5>
                <small className="text-muted">
                  {order.createdAt
                    ?.toDate()
                    .toLocaleString("en-IN")}
                </small>
              </div>
              <span
                className={`order-status status-${order.status.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {order.status}
              </span>
            </div>
            <hr />
            <div className="row g-4">
              {/* Customer Details */}
              <div className="col-lg-6">
                <h6>Customer Details</h6>
                <strong>{order.customerName}</strong>
                <p className="admin-customer-info">
                  <Mail size={17} />
                  {order.customerEmail}
                </p>
                <p className="admin-customer-info">
                  <Phone size={17} />
                  {order.phone}
                </p>
                <p className="admin-customer-info">
                  <MapPin size={17} />
                  {order.address}, {order.city}
                  {" - "}
                  {order.pincode}
                </p>
              </div>
              {/* Order Items */}
              <div className="col-lg-6">
                <h6>Ordered Items</h6>
                {order.items.map((item, index) => (
                  <div className="order-food-row" key={index} >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <strong>
                      ₹{item.price * item.quantity}
                    </strong>
                  </div>
                ))}
                <div className="summary-row mt-3">
                  <span>Delivery</span>
                  <strong>₹{order.deliveryCharge}</strong>
                </div>
                <div className="summary-total">
                  <strong>Total</strong>
                  <strong>₹{order.totalAmount}</strong>
                </div>
              </div>
            </div>
            <hr />
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">
                  Order Status
                </label>
                <select className="form-select" value={order.status} disabled={ updating !== null || order.paymentStatus === "Paid" } onChange={(event) => handleStatusChange( order.id, event.target.value ) } >
                  {statuses.map((status) => (
                    <option key={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">
                  Payment Status (COD)
                </label>
                <select className="form-select" value={order.paymentStatus} disabled={ updating !== null || order.status !== "Delivered" } onChange={(event) => handlePaymentChange( order.id, event.target.value ) } >
                  <option>Pending</option>
                  <option>Paid</option>
                </select>
              </div>
            </div>
          </div>
        ))
      )}
    </>
  );
}
export default ManageOrders;
