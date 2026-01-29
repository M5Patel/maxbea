import { motion } from "framer-motion";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import "./wishlist.css";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return <h2 style={{ textAlign: "center", padding: "80px" }}>Your wishlist is empty ❤️</h2>;
  }

  return (
    <motion.div
      className="wishlist-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1>My Wishlist</h1>

      <div className="wishlist-grid">
        {wishlist.map((item) => (
          <motion.div
            key={item.id}
            className="wishlist-card"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={item.image}
              alt={item.title}
              onClick={() => navigate(`/product/${item.id}`)}
            />
            <h4>{item.title.slice(0, 35)}...</h4>
            <p>${item.price}</p>
            <button onClick={() => removeFromWishlist(item.id)}>Remove</button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
