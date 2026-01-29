import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import Loader from "../components/Loader";
import { headphoneProducts } from "../data/headphones";
import "./products.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setProducts(headphoneProducts);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loader-wrapper">
        <Loader />
      </div>
    );
  }

  return (
    <motion.div
      className="products-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="products-title">🎧 Premium Headphones Collection</h1>

      <div className="products-grid">
        {products.map((item) => (
          <motion.div
            key={item.id}
            className="product-card"
            whileHover={{ y: -10, scale: 1.05 }}
          >
            <div
              className="product-image"
              onClick={() => navigate(`/product/${item.id}`)}
            >
              <img src={item.image} alt={item.title} />
            </div>

            <h4>{item.title}</h4>
            <p className="price">${item.price}</p>
            <p className="desc">{item.description}</p>

            <div className="product-actions">
              <button
                className="cart-btn"
                onClick={() => addToCart(item, 1)}
              >
                <FaShoppingCart /> Add
              </button>

              <button
                className="wish-btn"
                onClick={() =>
                  isInWishlist(item.id)
                    ? removeFromWishlist(item.id)
                    : addToWishlist(item)
                }
              >
                <FaHeart
                  style={{
                    color: isInWishlist(item.id) ? "#ff3c78" : "#aaa",
                  }}
                />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
