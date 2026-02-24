// src/components/layout/header/Header.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import scss from "./Header.module.scss";

const Header = ({ cartCount = 0, onSearch }) => {
  return (
    <header className={scss.header}>
      <div className="container">
        <div className={scss.row}>
          <NavLink to="/" className={scss.logo}>
            <span className={scss.logoIcon}>🍔</span>
            <h2>FoodGo</h2>
          </NavLink>

          <nav className={scss.nav}>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Home
            </NavLink>
            <NavLink
              to="/menu"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Menu
            </NavLink>
            <NavLink
              to="/categories"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Categories
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? scss.active : "")}
            >
              Contact
            </NavLink>
          </nav>

          <div className={scss.actions}>
            <div className={scss.search}>
              <input
                type="text"
                placeholder="Search food..."
                onChange={(e) => onSearch?.(e.target.value)}
              />
            </div>

            <NavLink to="/cart" className={scss.cartBtn}>
              🛒
              {cartCount > 0 && <span className={scss.badge}>{cartCount}</span>}
            </NavLink>

            <NavLink to="/login" className={scss.loginBtn}>
              Войти
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
