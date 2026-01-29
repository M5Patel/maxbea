import { motion, AnimatePresence } from "framer-motion";
import {
  FaHeart,
  FaShoppingBag,
  FaMoon,
  FaSun,
  FaUserCircle,
} from "react-icons/fa";
import {FiSearch} from "react-icons/fi";
import logo from "../image/logo.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useState } from "react";
import "./navbar.css";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className="navbar-main"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="navbar-container">
        {/* LOGO */}
        <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="MAX Logo" className="nav-logo-img" />
        </Link>

        {/* MENU */}
        <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <NavLink
            to="/"
            end
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <motion.span
            className="nav-products-link"
            onClick={() => {
              navigate("/products");
              setMenuOpen(false);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Products
          </motion.span>
        </nav>

        {/* SEARCH */}
        <div className="nav-search">
          <FiSearch />
          <input type="text" placeholder="Search headphones..." />
        </div>

        {/* ACTION ICONS */}
        <div className="nav-actions">
          {/* THEME */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="nav-icon-btn"
            onClick={toggleTheme}
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </motion.button>

          {/* WISHLIST */}
          <Link to="/wishlist" className="badge-wrapper">
            <div className="nav-icon-btn">
              <FaHeart />
            </div>
            <AnimatePresence>
              {wishlist.length > 0 && (
                <motion.span
                  className="badge-count"
                  initial={{ scale: 0, y: -6 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0, y: -6 }}
                >
                  {wishlist.length}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* CART */}
          <Link to="/cart" className="badge-wrapper">
            <div className="nav-icon-btn">
              <FaShoppingBag />
            </div>
            <AnimatePresence>
              {cart.length > 0 && (
                <motion.span
                  className="badge-count"
                  initial={{ scale: 0, y: -6 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0, y: -6 }}
                >
                  {cart.length}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* PROFILE */}
          <Link to="/profile">
            <motion.div
              className="nav-profile"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <FaUserCircle />
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
