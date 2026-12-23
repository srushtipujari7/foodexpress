import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Package, MapPin, CalendarDays, RefreshCw, ShoppingBag, Banknote, } from "lucide-react";
import { getMyOrders } from "../services/orderService";
function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  async function fetchOrders() {
    try {
      setLoading(true);
      setError("");
      const data = await getMyOrders();
      setOrders(data);
    } catch {
      setError("Unable to load your orders.");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    let active = true;
    getMyOrders()
      .then(data => { if (active) setOrders(data); })
      .catch(() => { if (active) setError("Unable to load your orders."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  function formatDate(timestamp) {
    if (!timestamp) return "Just now";
    return timestamp.toDate().toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }
  function getStatusClass(status) {
    return `status-${status.toLowerCase().replace(/\s+/g, "-")}`;
  }
  return (
    <section className="orders-page py-5">
      <div className="container">
        <div className="orders-heading">
          <div>
            <h1>My Orders</h1>
            <p className="text-muted mb-0">
              View and track your food orders.
            </p>
          </div>
          <button className="btn refresh-orders-btn" onClick={fetchOrders} disabled={loading} >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" />
            <p className="text-muted mt-3">
              Loading your orders...
            </p>
          </div>
        ) : error ? (
          <div className="alert alert-danger">
            {error}
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-orders text-center">
            <ShoppingBag size={65} color="#f97316" />
            <h3 className="mt-3">No orders yet</h3>
            <p className="text-muted">
              Your delicious food journey starts here.
            </p>
            <Link to="/menu" className="btn cart-primary-btn">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div className="order-card" key={order.id}>
                {/* Order Header */}
                <div className="order-card-header">
                  <div>
                    <h5>
                      <Package size={20} />
                      Order #{order.id.slice(-8).toUpperCase()}
                    </h5>
                    <small className="text-muted">
                      <CalendarDays size={15} className="me-1" />
                      {formatDate(order.createdAt)}
                    </small>
                  </div>
                  <span
                    className={`order-status ${getStatusClass(order.status)}`}
                  >
                    {order.status}
                  </span>
                </div>
                {/* Order Items */}
                <div className="order-card-body">
                  <h6 className="mb-3">Ordered Items</h6>
                  {order.items.map((item, index) => (
                    <div
                      className="order-food-row"
                      key={`${item.foodId}-${index}`}
                    >
                      <div>
                        <strong>{item.name}</strong>
                        <small className="d-block text-muted">
                          ₹{item.price} × {item.quantity}
                        </small>
                      </div>
                      <strong>
                        ₹{item.price * item.quantity}
                      </strong>
                    </div>
                  ))}
                  <hr />
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <strong>₹{order.subtotal}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Delivery Charge</span>
                    <strong>
                      {order.deliveryCharge === 0
                        ? "FREE"
                        : `₹${order.deliveryCharge}`}
                    </strong>
                  </div>
                  <div className="summary-total">
                    <strong>Total Amount</strong>
                    <strong>₹{order.totalAmount}</strong>
                  </div>
                </div>
                {/* Delivery Information */}
                <div className="order-card-footer">
                  <div className="order-delivery-details">
                    <MapPin size={21} />
                    <div>
                      <strong>Delivery Address</strong>
                      <p className="mb-0">
                        {order.customerName}
                      </p>
                      <p className="mb-0">
                        {order.address}, {order.city} - {order.pincode}
                      </p>
                      <p className="mb-0">
                        Phone: {order.phone}
                      </p>
                    </div>
                  </div>
                  <div className="order-payment-details">
                    <Banknote size={21} />
                    <div>
                      <strong>Cash on Delivery</strong>
                      <p className="mb-0">
                        Payment: {order.paymentStatus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
export default Orders;
