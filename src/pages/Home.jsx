import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";
import Footer from "../components/layout/Footer";
import H1 from "../components/image/h1.png";

import {
  FaBatteryFull,
  FaVolumeUp,
  FaBluetooth,
  FaStar,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaCreditCard,
  FaHeadphones,
} from "react-icons/fa";

import "./home.css";

export default function Home() {
  const controls = useAnimation();
  const productsRef = useRef(null);
  const { addToCart } = useCart();

  const productImages = [
    "https://www.leafstudios.in/cdn/shop/files/1_a43c5e0b-3a47-497d-acec-b4764259b10e_grande.png?v=1750486829",
    "https://www.ooberpad.com/cdn/shop/products/B_WPx7_S2-grey.jpg?v=1670560675&width=1200",
    "https://xrocker.co.uk/cdn/shop/files/x-rocker-panther-rgb-gaming-headset-1_1000x1000_crop_center.jpg?v=1753873720",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkmjnQ-_QY7JsX9-vOAxHINhiEu9-VbZq4oQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFcGcpdtbnfC9cavLM2vxaHqypzZ33PAc6xA&s",
    "https://cdn-reichelt.de/bilder/web/artikel_ws/EB00%2FAPPLE_MXP63ZMA_01.jpg?type=Product&",
    "https://rukminim2.flixcart.com/image/480/640/xif0q/headphone/w/r/f/-original-imagmnf4ckhngzeb.jpeg?q=90",
    "https://sc04.alicdn.com/kf/Hf5396a40595a4854b1a5e1be1a8a1671X/ONIKUMA-K9-Girls-Kitty-Ear-Pink-Headset-7.1-Stereo-RGB-Light-3.5mm-Port-Gaming-Headset-Cat-Ear-Headphones.jpg",
  ];

  const products = [
    { name: "AirBeat Pro Max", price: "$299", color: "#6C63FF" },
    { name: "SoundWave Elite", price: "$249", color: "#FF6584" },
    { name: "Quantum Bass", price: "$199", color: "#3EDBF0" },
    { name: "Studio Pro X", price: "$349", color: "#FFC75F" },
    { name: "Night Edition", price: "$279", color: "#4CAF50" },
    { name: "Ultra ANC", price: "$399", color: "#FF3C78" },
    { name: "Game X", price: "$349", color: "#FFC75F" },
    { name: "Pro Wireless", price: "$259", color: "#6C63FF" },
  ];

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleAddToCart = (product, index) => {
    addToCart({
      id: Date.now(),
      title: product.name,
      price: Number(product.price.replace("$", "")),
      image: productImages[index],
      qty: 1,
    });
  };

  useEffect(() => {
    controls.start("visible");
  }, [controls]);

  return (
    <motion.div
      className="home-canvas"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* HERO */}
      <section className="hero-section glass-hero">
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">🔥 New Launch 2026</div>
            <h1>
              Next<span>Gen</span> <br /> Headphones
            </h1>
            <p>
              Experience crystal-clear sound with ANC and 40+ hours battery life.
            </p>
            <button className="hero-btn-primary" onClick={scrollToProducts}>
              Shop Collection
            </button>
          </div>

          <div className="hero-right">
            <div className="hero-image-container">
              <img src={H1} alt="Headphones" />
            </div>

            <div className="hero-features">
              {[
                { icon: FaBatteryFull, title: "Battery", value: "40Hrs" },
                { icon: FaVolumeUp, title: "ANC", value: "Active" },
                { icon: FaBluetooth, title: "Bluetooth", value: "5.3" },
                { icon: FaHeadphones, title: "Drivers", value: "40mm" },
              ].map((f, i) => (
                <div key={i} className="feature-widget">
                  <f.icon />
                  <h4>{f.title}</h4>
                  <p>{f.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section glass-section" ref={productsRef}>
        <h2 className="gradient-text slide-title">🔥 Trending Collection</h2>

        <div className="products-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card glass-card">
              <div className="product-image-wrapper">
                <img src={productImages[index]} alt={product.name} />
              </div>

              <div className="product-info">
                <h4>{product.name}</h4>
                <div className="product-price">{product.price}</div>
                <div className="product-rating">
                  <FaStar /> 4.9 (2.5k)
                </div>
              </div>

              <button
                className="add-to-cart-btn"
                onClick={() => handleAddToCart(product, index)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST */}
      <section className="trust-section glass-section">
        <h2 className="gradient-text slide-title">🛡️ 100% Guaranteed</h2>
        <div className="trust-grid">
          {[
            { icon: FaTruck, title: "Free Shipping" },
            { icon: FaShieldAlt, title: "1 Year Warranty" },
            { icon: FaUndo, title: "Easy Returns" },
            { icon: FaCreditCard, title: "Secure Payment" },
          ].map((item, i) => (
            <div key={i} className="trust-card glass-card">
              <item.icon />
              <h4>{item.title}</h4>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </motion.div>
  );
}
