import React from "react";
import { Card as BSCard, Button } from "react-bootstrap";

const ArticleCard = ({ article, setShowArticle, setReadLaterItems }) => {
  return (
    <div className="col-md-3">
      <BSCard
        style={{ cursor: "pointer" }}
        onClick={() => setShowArticle(article)}
      >
        <BSCard.Img
          variant="top"
          src={article.image}
          style={{ height: "150px", objectFit: "cover" }}
        />
        <BSCard.Body>
          <BSCard.Title>{article.title}</BSCard.Title>
          <Button
            variant="success"
            onClick={(e) => {
              e.stopPropagation();
              setReadLaterItems((prev) => {
                if (prev.some((item) => item.id === article.id)) return prev;
                return [...prev, article];
              });
            }}
          >
            Read Later
          </Button>
        </BSCard.Body>
      </BSCard>
    </div>
  );
};

export default ArticleCard;
