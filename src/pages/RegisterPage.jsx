import React, { useState } from "react";
import { Container, Form, Button, Card, Navbar, Nav, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import DelayedLink from "../components/DelayedLink";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    // Name validation
    if (!name) newErrors.name = "Name is required";

    // Email validation
    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Email is invalid";

    // Password validation
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";

    // Confirm password validation
    if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Register submitted", { name, email, password });
      alert("Registration successful (demo)");
      // Here you can call your backend API later
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Navbar */}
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
              <Nav.Link as={DelayedLink} to="/services">Services</Nav.Link>
              <Nav.Link as={DelayedLink} to="/contact">Contact</Nav.Link>
              <Nav.Link as={DelayedLink} to="/login">Login</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Registration Form */}
      <Container className="d-flex justify-content-center align-items-center flex-grow-1 mt-5 mb-5">
        <Card className="shadow-sm p-4" style={{ maxWidth: "450px", width: "100%" }}>
          <h2 className="fw-bold text-center text-primary mb-4">Register</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                isInvalid={!!errors.email}
              />
              <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                isInvalid={!!errors.password}
              />
              <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formConfirmPassword">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                isInvalid={!!errors.confirmPassword}
              />
              <Form.Control.Feedback type="invalid">{errors.confirmPassword}</Form.Control.Feedback>
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100 mb-3">
              Register
            </Button>

            <p className="text-center">
              Already have an account?{" "}
              <DelayedLink to="/login" className="text-primary fw-bold">
                Login
              </DelayedLink>
            </p>
          </Form>
        </Card>
      </Container>

      {/* Footer */}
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

export default RegisterPage;
