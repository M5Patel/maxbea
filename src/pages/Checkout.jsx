import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Loader from "../components/Loader";
import "./checkout.css";


export default function Checkout() {
const { cart, totalPrice, clearCart } = useCart();

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        <h2>Your cart is empty 🛒</h2>
      </div>
    );
  }

 const handlePlaceOrder = () => {
  setLoading(true);

  setTimeout(() => {
    clearCart();       
    setLoading(false);
    navigate("/success"); 
  }, 2500);
};

  // Show loader when payment is processing
  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Loader />
        <p style={{ marginTop: "20px", fontSize: "18px" }}>
          Processing your payment...
        </p>
      </div>
    );
  }

  return (
    <motion.div
      className="checkout-page"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1>Checkout</h1>

      <div className="checkout-grid">
        {/* LEFT – SHIPPING FORM */}
        <div className="checkout-form">
          <h2>Shipping Address</h2>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <input type="text" placeholder="Phone Number" />
          <input type="text" placeholder="Street Address" />
          <input type="text" placeholder="City" />
          <input type="text" placeholder="State" />
          <input type="text" placeholder="Zip Code" />

          <h2>Payment Method</h2>
          <div className="payment-methods">
            <label>
              <input type="radio" name="payment" defaultChecked /> Credit / Debit
              Card
            </label>
            <label>
              <input type="radio" name="payment" /> UPI
            </label>
            <label>
              <input type="radio" name="payment" /> Cash on Delivery
            </label>
          </div>

          <button
            className="place-order-btn"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>

        {/* RIGHT – ORDER SUMMARY */}
        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="summary-item">
              <span>
                {item.title.slice(0, 20)} × {item.qty}
              </span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}

          <div className="summary-total">
            <h3>Total</h3>
            <h3>${totalPrice.toFixed(2)}</h3>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
