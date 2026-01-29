import "./footer.css";
import H1 from "../image/logo.png";
export default function Footer() {
  return (
    <footer className="footer-section glass-section">
      <div className="footer-content">
        {/* BRAND */}
       <div className="footer-brand">
  <div className="footer-logo">
    <img src={H1} alt="Logo" />
    <h3>
      Max<span>.</span>
    </h3>
  </div>
  <p>Premium audio since 2026</p>
</div>


        {/* LINKS */}
        <div className="footer-links">
          <div>
            <h4>Products</h4>
            <p>Headphones</p>
            <p>Accessories</p>
            <p>Speakers</p>
          </div>
          <div>
            <h4>Support</h4>
            <p>Help Center</p>
            <p>Warranty</p>
            <p>Contact</p>
          </div>
          <div>
            <h4>Company</h4>
            <p>About</p>
            <p>Careers</p>
            <p>Press</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Max. All rights reserved.</p>
      </div>
    </footer>
  );
}
