import React from "react";
import { Modal, Button } from "react-bootstrap";

const LoginModal = ({
  showLogin,
  setShowLogin,
  username,
  setUsername,
  password,
  setPassword,
  setLoggedIn,
  setLoginAlert,
}) => {
  return (
    <Modal
      show={showLogin}
      onHide={() => setShowLogin(false)}
      centered
      size="md"
    >
      <Modal.Header closeButton>
        <Modal.Title>Log In</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant="success"
          disabled={!username || !password}
          onClick={() => {
            setLoggedIn(true);
            setShowLogin(false);
            setUsername("");
            setPassword("");
            setLoginAlert(true);
            setTimeout(() => setLoginAlert(false), 3000);
          }}
        >
          Log In
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default LoginModal;
