import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Banknote, ShoppingBag, ArrowLeft, ShieldCheck, } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/orderService";
function Checkout() {
  const { user } = useAuth();
  const { cart, subtotal, deliveryCharge, totalAmount, clearCart, } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
    setError("");
  }
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const { name, phone, address, city, pincode } = formData;
    if (
      name.trim().length < 2 ||
      address.trim().length < 5 ||
      city.trim().length < 2
    ) {
      setError("Please enter valid delivery details.");
      return;
    }
    if (!/^[0-9]{10}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!/^[0-9]{6}$/.test(pincode.trim())) {
      setError("Please enter a valid 6-digit pincode.");
      return;
    }
    if (!cart.length) {
      setError("Your cart is empty.");
      return;
    }
    try {
      setSubmitting(true);
      const orderId = await placeOrder(
        cart,
        formData,
        totalAmount
      );
      clearCart();
      navigate(`/order-success/${orderId}`, {
        replace: true,
      });
    } catch (error) {
      setError(
        error.code === "permission-denied"
          ? "Unable to place order. Please check your account and order details."
          : error.message || "Unable to place order."
      );
    } finally {
      setSubmitting(false);
    }
  }
  if (!cart.length) {
    return (
      <section className="checkout-page py-5">
        <div className="container text-center">
          <ShoppingBag size={65} color="#f97316" />
          <h2 className="mt-3">Your cart is empty</h2>
          <p className="text-muted">
            Add some delicious food before checkout.
          </p>
          <Link to="/menu" className="btn cart-primary-btn">
            Explore Menu
          </Link>
        </div>
      </section>
    );
  }
  return (
    <section className="checkout-page py-5">
      <div className="container">
        <Link to="/cart" className="checkout-back">
          <ArrowLeft size={18} />
          Back to Cart
        </Link>
        <h1 className="checkout-title mt-3 mb-4">
          Checkout
        </h1>
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="row g-4">
            {/* Delivery Details */}
            <div className="col-lg-7">
              <div className="checkout-panel">
                <h4 className="checkout-heading">
                  <MapPin size={23} />
                  Delivery Details
                </h4>
                <div className="mb-3">
                  <label className="form-label">
                    Name
                  </label>
                  <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} placeholder="Enter your name" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Email Address
                  </label>
                  <input type="email" className="form-control" value={user?.email || ""} readOnly />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Phone Number
                  </label>
                  <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} placeholder="Enter 10-digit phone number" maxLength={10} inputMode="numeric" required />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Delivery Address
                  </label>
                  <textarea name="address" className="form-control" rows={3} value={formData.address} onChange={handleChange} placeholder="House number, street and area" required />
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      City
                    </label>
                    <input type="text" name="city" className="form-control" value={formData.city} onChange={handleChange} placeholder="Enter city" required />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      Pincode
                    </label>
                    <input type="text" name="pincode" className="form-control" value={formData.pincode} onChange={handleChange} placeholder="Enter pincode" maxLength={6} inputMode="numeric" required />
                  </div>
                </div>
              </div>
              {/* Payment Method */}
              <div className="checkout-panel mt-4">
                <h4 className="checkout-heading">
                  <Banknote size={23} />
                  Payment Method
                </h4>
                <div className="payment-option">
                  <input type="radio" checked readOnly aria-label="Cash on Delivery" />
                  <Banknote size={30} />
                  <div>
                    <strong>Cash on Delivery</strong>
                    <p className="mb-0 text-muted">
                      Pay when your food arrives.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Order Summary */}
            <div className="col-lg-5">
              <div className="checkout-panel checkout-summary">
                <h4 className="checkout-heading">
                  <ShoppingBag size={23} />
                  Order Summary
                </h4>
                {cart.map((item) => (
                  <div className="checkout-food-item" key={item.id} >
                    <img src={item.image} alt={item.name} />
                    <div className="flex-grow-1">
                      <h6>{item.name}</h6>
                      <small className="text-muted">
                        Qty: {item.quantity}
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
                  <strong>₹{subtotal}</strong>
                </div>
                <div className="summary-row">
                  <span>Delivery Charge</span>
                  {deliveryCharge === 0 ? (
                    <strong className="text-success">
                      FREE
                    </strong>
                  ) : (
                    <strong>₹{deliveryCharge}</strong>
                  )}
                </div>
                <hr />
                <div className="summary-total">
                  <strong>Total Amount</strong>
                  <strong>₹{totalAmount}</strong>
                </div>
                <button type="submit" className="btn cart-primary-btn w-100 mt-4" disabled={submitting} >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Placing Order...
                    </>
                  ) : (
                    "Place Order"
                  )}
                </button>
                <p className="checkout-secure mt-3 mb-0">
                  <ShieldCheck size={17} />
                  Cash on Delivery
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
export default Checkout;
