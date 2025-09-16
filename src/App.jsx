import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

// კომპონენტების იმპორტი
import Header from "./components/Header";
import ArticleCard from "./components/ArticleCard";
import Carousel from "./components/Carousel";
import LoginModal from "./components/LoginModal";
import RegisterModal from "./components/RegisterModal";
import ReadLaterModal from "./components/ReadLaterModal";
import ArticleModal from "./components/ArticleModal";

function App() {
  // State-ები
  const [showArticle, setShowArticle] = useState(null);
  const [showReadLater, setShowReadLater] = useState(false);
  const [readLaterItems, setReadLaterItems] = useState([]);

  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginAlert, setLoginAlert] = useState(false);

  const [showRegister, setShowRegister] = useState(false);
  const [regUsername, setRegUsername] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [registerAlert, setRegisterAlert] = useState(false);

  // მონაცემები (სტატიკური სიები)
  const articles = [
    {
      id: 1,
      title: "Article 1",
      image: "/images/img1.jpg",
      content: "Full article 1 content...",
    },
    {
      id: 2,
      title: "Article 2",
      image: "/images/img1.jpg",
      content: "Full article 2 content...",
    },
    {
      id: 3,
      title: "Article 3",
      image: "/images/img1.jpg",
      content: "Full article 3 content...",
    },
    {
      id: 4,
      title: "Article 4",
      image: "/images/img1.jpg",
      content: "Full article 4 content...",
    },
    {
      id: 5,
      title: "Article 5",
      image: "/images/img1.jpg",
      content: "Full article 5 content...",
    },
    {
      id: 6,
      title: "Article 6",
      image: "/images/img1.jpg",
      content: "Full article 6 content...",
    },
    {
      id: 7,
      title: "Article 7",
      image: "/images/img1.jpg",
      content: "Full article 7 content...",
    },
    {
      id: 8,
      title: "Article 8",
      image: "/images/img1.jpg",
      content: "Full article 8 content...",
    },
  ];

  return (
    <div
      style={{ backgroundColor: "black", color: "white", minHeight: "100vh" }}
    >
      {/* Header */}
      <Header
        loggedIn={loggedIn}
        setShowLogin={setShowLogin}
        setShowRegister={setShowRegister}
        readLaterItems={readLaterItems}
        setShowReadLater={setShowReadLater}
      />

      {/* Main cards */}
      <div className="container py-5">
        <div className="row g-3">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              setShowArticle={setShowArticle}
              setReadLaterItems={setReadLaterItems}
            />
          ))}
        </div>
      </div>

      {/* Carousel */}
      <Carousel />

      {/* მოდალები */}
      <LoginModal
        showLogin={showLogin}
        setShowLogin={setShowLogin}
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
        setLoggedIn={setLoggedIn}
        setLoginAlert={setLoginAlert}
      />
      <RegisterModal
        showRegister={showRegister}
        setShowRegister={setShowRegister}
        regUsername={regUsername}
        setRegUsername={setRegUsername}
        regEmail={regEmail}
        setRegEmail={setRegEmail}
        regPassword={regPassword}
        setRegPassword={setRegPassword}
        setRegisterAlert={setRegisterAlert}
      />
      <ReadLaterModal
        showReadLater={showReadLater}
        setShowReadLater={setShowReadLater}
        readLaterItems={readLaterItems}
        setReadLaterItems={setReadLaterItems}
      />
      <ArticleModal showArticle={showArticle} setShowArticle={setShowArticle} />

      {/* Footer */}
      <footer
        className="text-center p-4"
        style={{
          background: "linear-gradient(to right, black, #004d00)",
          color: "white",
        }}
      >
        <p>Contact info: levankmbr@yahoo.com | Phone: +597 008 030</p>
      </footer>

      {/* Alerts */}
      {loginAlert && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            backgroundColor: "green",
            color: "white",
            padding: "10px 20px",
            borderRadius: "5px",
            zIndex: 1050,
          }}
        >
          You are logged in!
        </div>
      )}
      {registerAlert && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            backgroundColor: "green",
            color: "white",
            padding: "10px 20px",
            borderRadius: "5px",
            zIndex: 1050,
          }}
        >
          You have successfully registered!
        </div>
      )}
    </div>
  );
}

export default App;
