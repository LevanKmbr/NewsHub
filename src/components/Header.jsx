import React from "react";
import { Button } from "react-bootstrap";

const Header = ({
  loggedIn,
  setShowLogin,
  setShowRegister,
  readLaterItems,
  setShowReadLater,
}) => {
  return (
    <header
      className="d-flex flex-column flex-md-row justify-content-between align-items-center p-3"
      style={{ background: "linear-gradient(to right, #004d00, black)" }}
    >
      {/* Logo + Site name */}
      <div className="d-flex align-items-center mb-2 mb-md-0">
        <img
          src="/images/logo.png"
          alt="NewsHub Logo"
          style={{ width: "40px", height: "40px", marginRight: "10px" }}
        />
        <h2 style={{ cursor: "pointer", margin: 0 }}>NewsHub</h2>
      </div>

      {/* Navigation */}
      <nav className="d-flex flex-column flex-md-row align-items-center mt-2 mt-md-0">
        <Button
          variant="outline-light"
          className="me-md-2 mb-2 mb-md-0"
          onClick={() =>
            window.scrollTo({
              top: document.body.scrollHeight,
              behavior: "smooth",
            })
          }
        >
          Contact
        </Button>
        <Button
          variant="outline-light"
          className="me-md-2 mb-2 mb-md-0 position-relative"
          onClick={() => setShowReadLater(true)}
        >
          Read Later
          {readLaterItems.length > 0 && (
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-white text-dark"
              style={{ fontSize: "0.75rem" }}
            >
              {readLaterItems.length}
            </span>
          )}
        </Button>
        <Button
          variant={loggedIn ? "success" : "outline-light"}
          className="me-md-2 mb-2 mb-md-0 logged-in-btn"
          onClick={() => setShowLogin(true)}
        >
          {loggedIn ? "Logged In" : "Log In"}
        </Button>
        <Button variant="outline-light" onClick={() => setShowRegister(true)}>
          Register
        </Button>
      </nav>
    </header>
  );
};

export default Header;
