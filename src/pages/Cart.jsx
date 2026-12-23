import { Link } from "react-router-dom";
import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft, ArrowRight, Truck, } from "lucide-react";
import { useCart } from "../context/CartContext";
function Cart() {
  const { cart, cartCount, subtotal, deliveryCharge, totalAmount, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, } = useCart();
  // Clear cart confirmation
  function handleClearCart() {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      clearCart();
    }
  }
  // Empty cart
  if (cart.length === 0) {
    return (
      <section className="cart-page py-5">
        <div className="container">
          <div className="empty-cart text-center">
            <div className="empty-cart-icon">
              <ShoppingCart size={55} />
            </div>
            <h2>Your cart is empty</h2>
            <p className="text-muted">
              Looks like you haven't added any food yet.
            </p>
            <Link to="/menu" className="btn cart-primary-btn">
              Explore Menu <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="cart-page py-5">
      <div className="container">
        {/* Page heading */}
        <div className="mb-4">
          <h1 className="fw-bold">My Cart</h1>
          <p className="text-muted">
            Review your items before placing an order.
          </p>
        </div>
        <div className="row g-4">
          {/* Cart items */}
          <div className="col-lg-8">
            <div className="cart-items-panel">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0">
                  Cart Items ({cartCount})
                </h5>
                <button type="button" className="btn btn-sm btn-outline-danger" onClick={handleClearCart} >
                  Clear Cart
                </button>
              </div>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  {/* Food image */}
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  {/* Food details */}
                  <div className="cart-item-details">
                    <h5>{item.name}</h5>
                    <p className="text-muted small mb-2">
                      {item.category}
                    </p>
                    <p className="cart-item-price">
                      ₹{item.price}
                    </p>
                    {/* Quantity controls */}
                    <div className="quantity-control">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        <Minus size={16} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  {/* Item total and remove button */}
                  <div className="cart-item-actions">
                    <h5 className="fw-bold">
                      ₹{item.price * item.quantity}
                    </h5>
                    <button
                      type="button"
                      className="cart-remove-btn"
                      aria-label={`Remove ${item.name}`}
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>
                </div>
              ))}
              <Link to="/menu" className="continue-shopping" >
                <ArrowLeft size={18} />
                Continue Shopping
              </Link>
            </div>
          </div>
          {/* Order summary */}
          <div className="col-lg-4">
            <div className="order-summary">
              <h4 className="fw-bold mb-4">
                Order Summary
              </h4>
              <div className="summary-row">
                <span>Total Items</span>
                <span>{cartCount}</span>
              </div>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                {deliveryCharge === 0 ? (
                  <span className="text-success fw-semibold">
                    FREE
                  </span>
                ) : (
                  <span>₹{deliveryCharge}</span>
                )}
              </div>
              {/* Free delivery information */}
              <div className="delivery-info">
                <Truck size={20} />
                <div>
                  {subtotal >= 500 ? (
                    <span>
                      You unlocked free delivery!
                    </span>
                  ) : (
                    <span>
                      Add ₹{500 - subtotal} more
                      for free delivery.
                    </span>
                  )}
                </div>
              </div>
              {subtotal < 500 && (
                <div className="progress mb-3" style={{ height: "6px" }} >
                  <div
                    className="progress-bar"
                    role="progressbar"
                    aria-label="Free delivery progress"
                    aria-valuenow={Math.round(
                      (subtotal / 500) * 100
                    )}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    style={{
                      width: `${(subtotal / 500) * 100}%`,
                      backgroundColor: "#f97316",
                    }}
                  />
                </div>
              )}
              <hr />
              <div className="summary-total">
                <span>Total Amount</span>
                <span>₹{totalAmount}</span>
              </div>
             <Link to="/checkout" className="btn cart-primary-btn w-100 mt-4" >
  Proceed to Checkout
  <ArrowRight size={18} className="ms-2" />
</Link>
              <p className="text-muted small text-center mt-3 mb-0">
                Cash on Delivery Available
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Cart;
