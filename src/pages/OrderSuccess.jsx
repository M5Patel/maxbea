import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./orderSuccess.css";

export default function OrderSuccess() {
  return (
    <motion.div
      className="success-page"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="success-card"
        initial={{ y: 40 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="success-icon">✅</div>

        <h1>Order Placed Successfully!</h1>
        <p>
          Thank you for shopping with us. Your order has been confirmed and will
          be delivered soon.
        </p>

        <div className="success-actions">
          <Link to="/products" className="btn-primary">
            Continue Shopping
          </Link>
          <Link to="/" className="btn-outline">
            Go to Home
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
