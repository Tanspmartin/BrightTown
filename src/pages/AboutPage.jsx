import React from "react";
import { Container, Navbar, Nav, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import DelayedLink from "../components/DelayedLink";

const AboutPage = () => {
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
              <Nav.Link as={DelayedLink} to="/services">Services</Nav.Link>
              <Nav.Link as={DelayedLink} to="/contact">Contact</Nav.Link>
              <Nav.Link as={DelayedLink} to="/login">Login</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ About Content */}
      <Container className="py-5 flex-grow-1 mt-4">
        <h1 className="fw-bold text-primary text-center">About BrightTown</h1>
        <p className="text-muted mt-3 text-center w-75 mx-auto">
          BrightTown is a platform designed to empower local businesses by connecting them with
          customers through innovative digital solutions. We believe in supporting small businesses
          and helping them thrive in today’s fast-paced world.
        </p>

        {/* Mission & Vision */}
        <Row className="mt-5">
          <Col md={6} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <h3 className="fw-bold text-primary">Our Mission</h3>
                <p className="text-muted mt-3">
                  To empower local businesses by making technology simple, affordable, and
                  effective. We provide tools that help entrepreneurs expand their reach,
                  strengthen their community presence, and achieve sustainable growth.
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} className="mb-4">
            <Card className="h-100 shadow-sm border-0">
              <Card.Body>
                <h3 className="fw-bold text-primary">Our Vision</h3>
                <p className="text-muted mt-3">
                  To create a vibrant local economy where small businesses thrive, communities
                  grow stronger, and technology bridges the gap between entrepreneurs and customers.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Our Values */}
        <section className="mt-5">
          <h2 className="fw-bold text-primary text-center">Our Core Values</h2>
          <Row className="mt-4 text-center">
            <Col md={4} className="mb-4">
              <i className="bi bi-people fs-1 text-success"></i>
              <h5 className="fw-bold mt-2">Community First</h5>
              <p className="text-muted">We focus on building strong local connections.</p>
            </Col>
            <Col md={4} className="mb-4">
              <i className="bi bi-lightbulb fs-1 text-warning"></i>
              <h5 className="fw-bold mt-2">Innovation</h5>
              <p className="text-muted">We bring modern solutions to traditional businesses.</p>
            </Col>
            <Col md={4} className="mb-4">
              <i className="bi bi-shield-check fs-1 text-primary"></i>
              <h5 className="fw-bold mt-2">Trust</h5>
              <p className="text-muted">We ensure reliability and transparency in what we do.</p>
            </Col>
          </Row>
        </section>

        {/* Team Section (Preview) */}
        <section className="mt-5">
          <h2 className="fw-bold text-primary text-center">Meet Our Team</h2>
          <Row className="mt-4 text-center">
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Img variant="top" src="https://via.placeholder.com/200" className="rounded-circle p-3" />
                <Card.Body>
                  <h5 className="fw-bold">John Doe</h5>
                  <p className="text-muted">Founder & CEO</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Img variant="top" src="https://via.placeholder.com/200" className="rounded-circle p-3" />
                <Card.Body>
                  <h5 className="fw-bold">Jane Smith</h5>
                  <p className="text-muted">Head of Operations</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Img variant="top" src="https://via.placeholder.com/200" className="rounded-circle p-3" />
                <Card.Body>
                  <h5 className="fw-bold">Michael Lee</h5>
                  <p className="text-muted">Tech Lead</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </section>

        {/* Call to Action */}
        <section className="mt-5 text-center">
          <h2 className="fw-bold text-dark">Want to Join Our Journey?</h2>
          <p className="text-muted w-75 mx-auto mt-3">
            We’re always looking for passionate people and local businesses to collaborate with.
            Let’s work together to build a brighter future for our communities.
          </p>
        </section>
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

export default AboutPage;
