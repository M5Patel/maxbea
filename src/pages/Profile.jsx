import { motion } from "framer-motion";
import "./profile.css";

export default function Profile() {
  return (
    <motion.div
      className="profile-page"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="profile-card glass-card">
        <div className="profile-avatar">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="User"
          />
        </div>

        <h2>Welcome, User 👋</h2>
        <p className="profile-email">user@email.com</p>

        <div className="profile-actions">
          <button>Edit Profile</button>
          <button className="logout-btn">Logout</button>
        </div>
         
      </div>
    </motion.div>
  );
}
