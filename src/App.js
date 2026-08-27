import React from "react";
import { Card, Container, Badge } from "react-bootstrap";

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

import "./App.css";

const firstName = "Koffi";

function App() {
  return (
    <div className="app-page">
      <Container className="d-flex flex-column align-items-center">
        <div className="page-title">
          <span className="small-title">PRODUCT SPOTLIGHT</span>
          <h1>Discover something special.</h1>
          <p>A simple React component exercise.</p>
        </div>

        <Card className="product-card">
          <div className="image-container">
            <Image />

            <Badge bg="dark" className="product-badge">
              Premium
            </Badge>
          </div>

          <Card.Body>
            <Name />

            <Price />

            <Description />

            <button className="product-button">
              View Product
            </button>
          </Card.Body>
        </Card>

        <div className="welcome-section">
          <h3>
            {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
          </h3>

          {firstName && (
            <img
              src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${firstName ? firstName : "Ezekiel"}`}
              alt={firstName}
              className="profile-image"
            />
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;