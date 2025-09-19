import React from "react";
import { Container, Row, Col, Card, Navbar, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import DelayedLink from "../components/DelayedLink";

const ServicesPage = () => {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* ✅ Navbar */}
      <Navbar bg="white" expand="lg" className="shadow-sm sticky-top">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">
            BrightTown
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={DelayedLink} to="/">Home</Nav.Link>
              <Nav.Link as={DelayedLink} to="/about">About</Nav.Link>              
              <Nav.Link as={DelayedLink} to="/contact">Contact</Nav.Link>
              <Nav.Link as={DelayedLink} to="/login">Login</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ Services Content */}
      <Container className="py-5 flex-grow-1">
        <h1 className="fw-bold text-primary text-center mb-3">Our Services</h1>
        <p className="text-center text-muted mb-5">
          At BrightTown, we provide modern digital solutions to help local businesses grow and thrive.
        </p>

        <Row>
          {/* Digital Marketing */}
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center">
                <i className="bi bi-megaphone fs-1 text-primary mb-3"></i>
                <h5 className="fw-bold text-primary">Digital Marketing</h5>
                <p className="text-muted">
                  Helping your business reach more customers with targeted online campaigns, SEO, and social media strategies.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* Web Development */}
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center">
                <i className="bi bi-laptop fs-1 text-success mb-3"></i>
                <h5 className="fw-bold text-primary">Web Development</h5>
                <p className="text-muted">
                  Building responsive, modern websites that effectively represent your brand and engage your customers.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* Business Consulting */}
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center">
                <i className="bi bi-bar-chart-line fs-1 text-warning mb-3"></i>
                <h5 className="fw-bold text-primary">Business Consulting</h5>
                <p className="text-muted">
                  Providing expert insights and strategies to help your local business grow sustainably and profitably.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* Mobile App Development */}
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center">
                <i className="bi bi-phone fs-1 text-danger mb-3"></i>
                <h5 className="fw-bold text-primary">Mobile App Development</h5>
                <p className="text-muted">
                  Creating user-friendly mobile apps to keep your business connected with customers on the go.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* Branding & Design */}
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center">
                <i className="bi bi-palette fs-1 text-info mb-3"></i>
                <h5 className="fw-bold text-primary">Branding & Design</h5>
                <p className="text-muted">
                  Enhancing your brand identity with creative logos, graphics, and designs tailored to your vision.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* E-Commerce Solutions */}
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <Card.Body className="text-center">
                <i className="bi bi-bag fs-1 text-secondary mb-3"></i>
                <h5 className="fw-bold text-primary">E-Commerce Solutions</h5>
                <p className="text-muted">
                  Helping businesses set up and grow their online stores with secure, scalable, and user-friendly platforms.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* ✅ Why Choose Us Section */}
        <div className="mt-5 text-center">
          <h2 className="fw-bold text-primary">Why Choose BrightTown?</h2>
          <p className="text-muted mb-4">We’re not just service providers – we’re growth partners.</p>
          <Row>
            <Col md={4}>
              <h5 className="fw-bold text-success"><i className="bi bi-lightning-charge-fill me-2"></i>Fast & Reliable</h5>
              <p className="text-muted">Quick project delivery without compromising quality.</p>
            </Col>
            <Col md={4}>
              <h5 className="fw-bold text-warning"><i className="bi bi-people-fill me-2"></i>Customer-Centered</h5>
              <p className="text-muted">We tailor every solution to your business needs.</p>
            </Col>
            <Col md={4}>
              <h5 className="fw-bold text-info"><i className="bi bi-shield-lock-fill me-2"></i>Secure & Trusted</h5>
              <p className="text-muted">Your data and business are safe with us.</p>
            </Col>
          </Row>
        </div>
      </Container>

      {/* ✅ Footer */}
      <footer className="bg-light text-dark pt-5 pb-3 mt-auto border-top">
        <Container>
          <Row className="gy-4">
            {/* Brand + About */}
            <Col md={4}>
              <h4 className="fw-bold text-primary">BrightTown</h4>
              <p className="text-muted">
                Empowering local businesses with smart digital tools to grow and
                connect with more customers. Together, we build a brighter town.
              </p>
            </Col>

            {/* Quick Links */}
            <Col md={2}>
              <h5 className="fw-bold mb-3">Quick Links</h5>
              <ul className="list-unstyled">
                <li><a href="/" className="text-muted text-decoration-none">Home</a></li>
                <li><a href="/about" className="text-muted text-decoration-none">About</a></li>
                <li><a href="/blog" className="text-muted text-decoration-none">Blog</a></li>
                <li><a href="/contact" className="text-muted text-decoration-none">Contact</a></li>
              </ul>
            </Col>

            {/* Contact Info */}
            <Col md={3}>
              <h5 className="fw-bold mb-3">Contact</h5>
              <p className="mb-1 text-muted">
                <i className="bi bi-envelope-fill me-2 text-primary"></i>
                contact@brighttown.com
              </p>
              <p className="mb-1 text-muted">
                <i className="bi bi-telephone-fill me-2 text-primary"></i>
                +91 98765 43210
              </p>
              <p className="text-muted">
                <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
                Ernakulam, Kerala, India
              </p>
            </Col>

            {/* Social Links */}
            <Col md={3}>
              <h5 className="fw-bold mb-3">Follow Us</h5>
              <div className="d-flex gap-3 fs-4">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-danger"
                >
                  <i className="bi bi-instagram"></i>
                </a>
                <a
                  href="mailto:contact@brighttown.com"
                  className="text-success"
                >
                  <i className="bi bi-envelope-fill"></i>
                </a>
              </div>
            </Col>
          </Row>

          {/* Divider */}
          <hr className="my-4" />

          {/* Bottom Row */}
          <Row>
            <Col className="text-center text-muted">
              © {new Date().getFullYear()} BrightTown. All rights reserved.
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};

export default ServicesPage;
