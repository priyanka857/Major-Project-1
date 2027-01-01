import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

const PORTFOLIO_URL = "https://priyankadev.netlify.app/";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer py-4 mt-auto">
      <Container>
        <Row className="align-items-center gy-3 text-center text-md-start">
          <Col md={6}>
            <div
              className="fw-bold"
              style={{ letterSpacing: "0.1em", color: "#F8FAFC" }}
            >
              NovaKart
            </div>
            <div className="small mt-1">
              &copy; {year} NovaKart by{" "}
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noreferrer"
                className="fw-semibold"
                style={{ color: "var(--accent)" }}
              >
                Priyanka Pandiyan
              </a>
              . All rights reserved.
            </div>
          </Col>

          <Col
            md={6}
            className="d-flex justify-content-center justify-content-md-end flex-wrap gap-4"
          >
            <Link to="/">Home</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/profile">My Profile</Link>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
