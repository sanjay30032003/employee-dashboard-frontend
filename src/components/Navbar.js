import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2 className="logo">RS-TECH</h2>
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/employees" className={({ isActive }) => isActive ? "active" : ""}>
            Employee
          </NavLink>
        </li>
        <li>
          <NavLink to="/calendar" className={({ isActive }) => isActive ? "active" : ""}>
            Calendar
          </NavLink>
        </li>
        <li>
          <NavLink to="/messages" className={({ isActive }) => isActive ? "active" : ""}>
            Messages
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
