import React from "react";
import { Navbar, Container, Nav, Badge } from "react-bootstrap";
import { FaBell, FaMoon, FaSun, FaUserEdit, FaSignOutAlt } from "react-icons/fa";
import logo from "../assets/saylani-logo.png";

const Header = ({ darkMode, setDarkMode, unreadCount, onLogout }) => {

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark");
  };

  return (
    <Navbar bg="white" className="shadow-sm py-2 px-3">
      <Container fluid>

        {/* LEFT — LOGO */}
        <Navbar.Brand className="d-flex align-items-center">
          <img 
            src={logo} 
            alt="saylani" 
            // height="10"  {/* height reduced from 50 to 40 */}
            style={{ objectFit: "contain" }}
          />
        </Navbar.Brand>

        {/* RIGHT — ICONS */}
        <Nav className="ms-auto d-flex align-items-center gap-3">

          {/* 🌙 Dark Mode */}
          <div className="icon-btn" onClick={toggleDarkMode}>
            {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
          </div>

          {/* 🔔 Notification */}
          <div className="icon-btn position-relative">
            <FaBell size={20} />
            {unreadCount > 0 && (
              <Badge bg="danger" pill className="notification-badge">
                {unreadCount}
              </Badge>
            )}
          </div>

          {/* 👤 Edit Profile */}
          <div className="icon-btn">
            <FaUserEdit size={20} />
          </div>

          {/* 🚪 Logout */}
          <div className="icon-btn text-danger" onClick={onLogout}>
            <FaSignOutAlt size={20} />
          </div>

        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;