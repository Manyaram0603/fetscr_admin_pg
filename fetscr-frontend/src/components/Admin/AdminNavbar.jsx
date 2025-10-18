import React from "react";
import { NavLink } from "react-router-dom";
import "./AdminNavbar.css";

export default function AdminNavbar() {
  return (
    <nav className="admin-navbar">
      <div className="navbar-container">
        <h2 className="navbar-title">Fetscr Admin Panel</h2>
        <div className="admin-links">
          <NavLink
            to="/admin/stats"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/admin/users"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Users
          </NavLink>
          <NavLink
            to="/admin/payments"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Payments
          </NavLink>
          <NavLink
            to="/admin/queries"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Queries
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
