import React from "react";
import { Modal, Button } from "react-bootstrap";

const ArticleModal = ({ showArticle, setShowArticle }) => {
  if (!showArticle) return null;
  return (
    <Modal show={true} onHide={() => setShowArticle(null)} centered>
      <Modal.Header closeButton>
        <Modal.Title>{showArticle.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img
          src={showArticle.image}
          alt={showArticle.title}
          className="img-fluid mb-3"
        />
        <p>{showArticle.content}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowArticle(null)}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ArticleModal;
