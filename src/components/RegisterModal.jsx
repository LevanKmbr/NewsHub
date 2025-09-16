import React from "react";
import { Modal, Button } from "react-bootstrap";

const RegisterModal = ({
  showRegister,
  setShowRegister,
  regUsername,
  setRegUsername,
  regEmail,
  setRegEmail,
  regPassword,
  setRegPassword,
  setRegisterAlert,
}) => {
  return (
    <Modal
      show={showRegister}
      onHide={() => setShowRegister(false)}
      centered
      size="md"
    >
      <Modal.Header closeButton>
        <Modal.Title>Register</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Username"
          value={regUsername}
          onChange={(e) => setRegUsername(e.target.value)}
        />
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          value={regEmail}
          onChange={(e) => setRegEmail(e.target.value)}
        />
        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          value={regPassword}
          onChange={(e) => setRegPassword(e.target.value)}
        />
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant="success"
          disabled={!regUsername || !regEmail || !regPassword}
          onClick={() => {
            setShowRegister(false);
            setRegUsername("");
            setRegEmail("");
            setRegPassword("");
            setRegisterAlert(true);
            setTimeout(() => setRegisterAlert(false), 3000);
          }}
        >
          Register
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default RegisterModal;
