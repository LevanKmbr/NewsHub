import React from "react";
import { Modal as BSModal, Button } from "react-bootstrap";

function Modal({ content, onClose }) {
  return (
    <BSModal show={true} onHide={onClose} centered>
      <BSModal.Header closeButton>
        <BSModal.Title>{content.title}</BSModal.Title>
      </BSModal.Header>
      <BSModal.Body>
        <img
          src={content.image}
          alt={content.title}
          className="img-fluid mb-3"
        />
        <p>{content.content}</p>
      </BSModal.Body>
      <BSModal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </BSModal.Footer>
    </BSModal>
  );
}

export default Modal;
