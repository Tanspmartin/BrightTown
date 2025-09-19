// src/pages/BlogPage.jsx
import React from "react";
import { Container, Navbar, Nav, Row, Col, Card, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import DelayedLink from "../components/DelayedLink";

const BlogPage = () => {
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
              <Nav.Link as={DelayedLink} to="/about">About</Nav.Link>
              <Nav.Link as={DelayedLink} to="/contact">Contact</Nav.Link>
              <Nav.Link as={DelayedLink} to="/login">Login</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ Featured Blog */}
      <section className="bg-white shadow-sm py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <img
                src="/images/blog2.png"
                alt="Featured Story"
                className="img-fluid rounded shadow-sm"
              />
            </Col>
            <Col md={6}>
              <h2 className="fw-bold text-primary">The Future of Local Businesses in a Digital World</h2>
              <p className="text-muted mt-3">
                As more customers go online, small businesses must adapt or risk being left behind. 
                Discover how BrightTown is helping shop owners transform their operations with 
                modern tools while staying rooted in their communities.
              </p>
              <Button variant="primary" className="mt-2">Read More</Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ✅ Blog Articles */}
      <Container className="py-5 flex-grow-1">
        <h1 className="fw-bold text-primary text-center mb-4">Latest Articles</h1>
        <p className="text-muted text-center mb-5 w-75 mx-auto">
          Explore tips, success stories, and expert insights curated to help small businesses thrive.
        </p>

        <Row className="gy-4">
          {/* Blog Post 1 */}
          <Col md={6}>
            <Card className="shadow-sm border-0 h-100">
              <Card.Img variant="top" src="/images/blog1.png" />
              <Card.Body>
                <h4 className="fw-bold">How Local Businesses Can Thrive</h4>
                <p className="text-muted">By Admin • September 10, 2025</p>
                <p>
                  From creating a website to leveraging social media, discover how small shops can
                  boost visibility, reach more customers, and build sustainable growth.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* Blog Post 2 */}
          <Col md={6}>
            <Card className="shadow-sm border-0 h-100">
              <Card.Img variant="top" src="/images/blog2.png" />
              <Card.Body>
                <h4 className="fw-bold">BrightTown Success Story</h4>
                <p className="text-muted">By Team BrightTown • September 12, 2025</p>
                <p>
                  See how “Sweet Cravings,” a small bakery in Ernakulam, doubled their sales by 
                  embracing BrightTown’s digital solutions within just three months.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* Blog Post 3 */}
          <Col md={6}>
            <Card className="shadow-sm border-0 h-100">
              <Card.Img variant="top" src="/images/blog3.png" />
              <Card.Body>
                <h4 className="fw-bold">Top 5 Marketing Tips for Local Businesses</h4>
                <p className="text-muted">By BrightTown Experts • September 15, 2025</p>
                <ul className="text-muted small">
                  <li>Claim your Google Business profile.</li>
                  <li>Engage with customers on social media.</li>
                  <li>Offer referral discounts & loyalty rewards.</li>
                  <li>Create seasonal campaigns.</li>
                  <li>Gather customer feedback often.</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Newsletter Section */}
        <section className="bg-primary text-white rounded shadow-sm mt-5 p-5 text-center">
          <h3 className="fw-bold">Subscribe to Our Newsletter</h3>
          <p className="mt-2">Get the latest updates, tips, and success stories delivered to your inbox.</p>
          <Form className="d-flex justify-content-center mt-3">
            <Form.Control
              type="email"
              placeholder="Enter your email"
              className="w-50 me-2"
            />
            <Button variant="light">Subscribe</Button>
          </Form>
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
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="text-primary">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="text-danger">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="mailto:contact@brighttown.com" className="text-success">
                  <i className="bi bi-envelope-fill"></i>
                </a>
              </div>
            </Col>
          </Row>

          <hr className="my-4" />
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

export default BlogPage;
