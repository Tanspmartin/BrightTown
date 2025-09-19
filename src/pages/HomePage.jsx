import React from "react";
import { Container, Navbar, Nav, Button, Row, Col, Card, Carousel } from "react-bootstrap";
import { Link } from "react-router-dom";
import DelayedLink from "../components/DelayedLink";

const HomePage = () => {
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

      {/* Hero Section */}
      <section id="hero" className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center bg-white pt-5">
        <Container className="py-5">
          <h1 className="display-4 fw-bold text-dark mt-3">
            Welcome to <span className="text-primary">BrightTown</span>
          </h1>
          <p className="lead text-muted mt-3 w-75 mx-auto">
            Helping local businesses connect with customers through modern technology solutions.
          </p>
          <div className="mt-4">
            <Button variant="primary" size="lg" className="me-3">
              Get Started
            </Button>
            <Button variant="outline-secondary" size="lg">
              <Nav.Link as={DelayedLink} to="/about">Learn more</Nav.Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Services Section */}
      <section id="services" className="py-5 bg-white">
        <Container>
          {/* <h2 className="text-center fw-bold text-primary mb-4">Our Services</h2> */}
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body className="text-center">
                  <i className="bi bi-shop fs-1 text-primary mb-3"></i>
                  <h5 className="fw-bold">Business Listings</h5>
                  <p className="text-muted">
                    Help local businesses get discovered through digital directories.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body className="text-center">
                  <i className="bi bi-people fs-1 text-success mb-3"></i>
                  <h5 className="fw-bold">Community Engagement</h5>
                  <p className="text-muted">
                    Connect businesses with local customers in meaningful ways.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body className="text-center">
                  <i className="bi bi-graph-up-arrow fs-1 text-danger mb-3"></i>
                  <h5 className="fw-bold">Growth Solutions</h5>
                  <p className="text-muted">
                    Affordable tools and insights that help businesses grow.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About BrightTown Section */}
      <section
        id="about-details"
        className="py-5 position-relative text-dark"
        style={{
          background: "linear-gradient(135deg, #f8fbff 0%, #eef5ff 100%)",
        }}
      >
        {/* Decorative Wave Background */}
        <div
          className="position-absolute top-0 start-0 w-100"
          style={{ zIndex: 0, opacity: 0.1 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            style={{ width: "100%", height: "120px" }}
          >
            <path
              fill="#0d6efd"
              fillOpacity="1"
              d="M0,192L60,192C120,192,240,192,360,170.7C480,149,600,107,720,117.3C840,128,960,192,1080,218.7C1200,245,1320,235,1380,229.3L1440,224L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
            ></path>
          </svg>
        </div>

        <Container style={{ position: "relative", zIndex: 1 }}>
          <Row className="align-items-center">
            {/* Mission Card */}
            <Col md={6} className="mb-4 mb-md-0">
              <div className="p-4 rounded shadow bg-white h-100">
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-bullseye text-primary fs-1 me-3"></i>
                  <h2 className="fw-bold text-primary mb-0">Our Mission</h2>
                </div>
                <p className="text-muted">
                  BrightTown is committed to empowering local businesses by providing
                  easy-to-use digital tools that help them reach more customers and
                  grow sustainably.
                </p>
                <p className="text-muted">
                  We believe in making technology accessible, affordable, and
                  effective for small businesses.
                </p>
              </div>
            </Col>

            {/* Vision Card */}
            <Col md={6}>
              <div className="p-4 rounded shadow bg-white h-100">
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-lightbulb text-warning fs-1 me-3"></i>
                  <h2 className="fw-bold text-primary mb-0">Our Vision</h2>
                </div>
                <p className="text-muted">
                  To create a vibrant local economy where businesses thrive and
                  communities benefit from innovative technology solutions.
                </p>
                <p className="text-muted">
                  We aim to bridge the gap between customers and local businesses
                  through smart, modern solutions.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>


      {/* Blog / News Section */}
      <section id="news" className="py-5 bg-light">
        <Container>
          {/* <h2 className="text-center fw-bold text-primary mb-4">Latest Updates</h2> */}
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src="/images/blog1.png" alt="How Local Businesses Can Thrive" />
                <Card.Body>
                  <h5 className="fw-bold">How Local Businesses Can Thrive</h5>
                  <p className="text-muted">Practical tips for small shops to boost online presence.</p>
                  <Button variant="link" as={Link} to="/blog">Read More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src="/images/blog2.png" alt="BrightTown Success Story" />
                <Card.Body>
                  <h5 className="fw-bold">BrightTown Success Story</h5>
                  <p className="text-muted">How a local bakery doubled sales using our platform.</p>
                  <Button variant="link" as={Link} to="/blog">Read More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src="/images/blog3.png" alt="Top 5 Marketing Tips" />
                <Card.Body>
                  <h5 className="fw-bold">Top 5 Marketing Tips</h5>
                  <p className="text-muted">Simple strategies to reach more customers.</p>
                  <Button variant="link" as={Link} to="/blog">Read More</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-5 bg-white">
        <Container>
          <h2 className="text-center fw-bold text-primary mb-4">What Our Clients Say</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <p className="text-muted">
                    "BrightTown helped us connect with more customers than ever. Our sales grew 40% in just 3 months!"
                  </p>
                  <h6 className="fw-bold mt-3">– Sarah L., Café Owner</h6>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <p className="text-muted">
                    "The platform is simple, affordable, and really effective for small businesses like mine."
                  </p>
                  <h6 className="fw-bold mt-3">– Rajesh K., Boutique Shop</h6>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <p className="text-muted">
                    "BrightTown gave us visibility in our community. We now have loyal customers who found us online."
                  </p>
                  <h6 className="fw-bold mt-3">– Emily D., Bookstore</h6>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Carousel Section */}
      <section id="slideshow" className="py-5 bg-white">
        <Container className="text-center">
          {/* <h2 className="fw-bold text-primary mb-4">Highlights</h2> */}
          <div className="mx-auto" style={{ maxWidth: "600px" }}>
            <Carousel className="shadow rounded overflow-hidden">
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src="/images/blog1.png"
                  alt="First slide"
                />
                <Carousel.Caption>
                  <h5 className="fw-bold">Empowering Local Businesses</h5>
                  <p>We help small shops grow with smart digital solutions.</p>
                </Carousel.Caption>
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src="/images/blog2.png"
                  alt="Second slide"
                />
                <Carousel.Caption>
                  <h5 className="fw-bold">Connect With Customers</h5>
                  <p>Building stronger community engagement every day.</p>
                </Carousel.Caption>
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src="/images/blog3.png"
                  alt="Third slide"
                />
                <Carousel.Caption>
                  <h5 className="fw-bold">Grow With BrightTown</h5>
                  <p>Affordable solutions designed to scale your business.</p>
                </Carousel.Caption>
              </Carousel.Item>
            </Carousel>
          </div>
        </Container>
      </section>

      
      {/* Why Choose Us Section */}
      <section id="why-us" className="py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <img
                src="/images/main.png"
                alt="Why Choose BrightTown"
                className="img-fluid rounded shadow-sm"
              />
            </Col>
            
            <Col md={6}>
              <h2 className="fw-bold text-primary">Why Choose BrightTown?</h2>
              <ul className="list-unstyled mt-3">
                <li className="mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i> Easy-to-use digital tools
                </li>
                <li className="mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i> Affordable for small businesses
                </li>
                <li className="mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i> Trusted by local communities
                </li>
                <li className="mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i> Modern, scalable solutions
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>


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

export default HomePage;
