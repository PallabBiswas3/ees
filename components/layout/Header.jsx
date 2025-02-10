import React from "react";
import logo from "../images/logoEES.png";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div className="header-container">
      <div className="logo-name">
        <img src={logo} alt="logo" />
        <h1>Electrical Engineering Society</h1>
      </div>
      <div className="options-container">
        <ul className="options">
            <li><Link to='/'>Home</Link></li>
            <li><Link to='/events'>Events</Link></li>
            <li><Link to='/members'>Members</Link></li>
            <li><Link to='/materials'>Materials</Link></li>
        </ul>

      </div>
    </div>
  );
}

export default Header;
