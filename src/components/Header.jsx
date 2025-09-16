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
      className="d-flex justify-content-between align-items-center p-3"
      style={{ background: "linear-gradient(to right, #004d00, black)" }}
    >
      <h2 style={{ cursor: "pointer" }}>NewsHub</h2>
      <nav>
        <Button
          variant="outline-light"
          className="me-2"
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
          className="me-2 position-relative"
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
          onClick={() => setShowLogin(true)}
          className="logged-in-btn"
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
