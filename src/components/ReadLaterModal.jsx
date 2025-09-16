import React from "react";
import { Modal, Button } from "react-bootstrap";

const ReadLaterModal = ({
  showReadLater,
  setShowReadLater,
  readLaterItems,
  setReadLaterItems,
}) => {
  return (
    <Modal show={showReadLater} onHide={() => setShowReadLater(false)} centered>
      <Modal.Header closeButton>
        <Modal.Title>Read Later</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {readLaterItems.length === 0 ? (
          <p>No articles added yet.</p>
        ) : (
          readLaterItems.map((item) => (
            <div
              key={item.id}
              className="d-flex align-items-center justify-content-between mb-2 p-2 border rounded"
            >
              <div className="d-flex align-items-center">
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "cover",
                    marginRight: "10px",
                  }}
                />
                <span>{item.title}</span>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() =>
                  setReadLaterItems((prev) =>
                    prev.filter((article) => article.id !== item.id)
                  )
                }
              >
                Remove
              </Button>
            </div>
          ))
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowReadLater(false)}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ReadLaterModal;
