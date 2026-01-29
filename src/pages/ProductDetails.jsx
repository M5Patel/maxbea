import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";
import { headphoneProducts } from "../data/headphones";
import "./productDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      const found = headphoneProducts.find((p) => p.id === Number(id));
      setProduct(found);
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="loader-wrapper">
        <Loader />
      </div>
    );
  }

  if (!product) {
    return <div className="loader-wrapper">Product not found</div>;
  }

  return (
    <motion.div
      className="details-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="details-container">
        <motion.div
          className="details-image"
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <img src={product.image} alt={product.title} />
        </motion.div>

        <motion.div
          className="details-info"
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          <h1>{product.title}</h1>
          <p className="category">{product.category}</p>
          <p className="price">${product.price}</p>
          <div className="action-row">
            <div className="qty-box">
              <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>

            <button
              className="btn-primary"
              onClick={() => addToCart(product, qty)}
            >
              Add To Cart
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
