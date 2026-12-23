import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Package, ArrowRight, } from "lucide-react";
import { getOrderById } from "../services/orderService";
function OrderSuccess() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    async function fetchOrder() {
      try {
        const data = await getOrderById(orderId);
        setOrder(data);
      } catch {
        setError("Unable to load order details.");
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [orderId]);
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-warning" />
      </div>
    );
  }
  if (error || !order) {
    return (
      <div className="container text-center py-5">
        <div className="alert alert-danger">
          {error || "Order not found."}
        </div>
        <Link to="/orders" className="btn cart-primary-btn">
          My Orders
        </Link>
      </div>
    );
  }
  return (
    <section className="checkout-page py-5">
      <div className="container">
        <div className="order-success-card text-center">
          <div className="success-icon">
            <CheckCircle2 size={65} />
          </div>
          <h2>Order Placed Successfully!</h2>
          <p className="text-muted">
            Thank you for ordering with FoodExpress.
          </p>
          <div className="success-order-details">
            <small className="text-muted">
              Order ID
            </small>
            <h5 className="text-break">
              #{order.id}
            </h5>
            <hr />
            <div className="summary-row">
              <span>Total Amount</span>
              <strong>₹{order.totalAmount}</strong>
            </div>
            <div className="summary-row">
              <span>Payment Method</span>
              <strong>Cash on Delivery</strong>
            </div>
            <div className="summary-row">
              <span>Order Status</span>
              <span className="order-status status-pending">
                {order.status}
              </span>
            </div>
          </div>
          <Link to="/orders" className="btn cart-primary-btn w-100 mt-4" >
            <Package size={19} className="me-2" />
            View My Orders
          </Link>
          <Link to="/menu" className="btn btn-outline-secondary w-100 mt-3" >
            Continue Shopping
            <ArrowRight size={18} className="ms-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
export default OrderSuccess;
