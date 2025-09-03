import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.scss";

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Fashion AI", icon: "🤖" },
    { path: "/products", label: "Products", icon: "👗" },
    { path: "/create", label: "Add Product", icon: "➕" },
  ];

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>✨</span>
          Fashion AI Store
        </Link>

        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`${styles.navLink} ${
                  location.pathname === item.path ? styles.active : ""
                }`}
              >
                <span className={styles.icon}>{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
