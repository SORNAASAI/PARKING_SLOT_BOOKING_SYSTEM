import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Navbar, Nav } from "react-bootstrap";
import {
  FaCar,
  FaLock,
  FaCreditCard,
  FaBell,
  FaUserCog,
  FaMapMarkedAlt,
} from "react-icons/fa";

const LandingPage = () => {
  // Background images for hero section
  const images = [
    "http://pfactorial.in:8020/static/Parking_images/park_3.jpeg", // replace with your image path
    "https://wallpaperaccess.com/full/4327493.jpg",
    "https://irp-cdn.multiscreensite.com/md/unsplash/dms3rep/multi/photo-1506521781263-d8422e82f27a.jpg",
  ];

  const [currentImage, setCurrentImage] = useState(0);

  // Rotate images every 10s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div>
      {/* Navbar */}
      <Navbar style={{ backgroundColor: "#004030" ,minHeight: "12vh",}} variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand href="/">
            <FaCar className="me-2" />
            Parking Slot Booking
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
            <div>
              <Button variant="outline-light" href="/login" className="me-2">
                Login
              </Button>
              <Button
                style={{ backgroundColor: "#DCD0A8", borderColor: "#DCD0A8", color: "#004030" }}
                href="/register"
              >
                Sign Up
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section with slideshow */}
      <section
        className="text-white text-center d-flex align-items-center"
        style={{
          minHeight: "65vh",
          backgroundImage: `url(${images[currentImage]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "background-image 1s ease-in-out",
        }}
      >
        <Container>
          <h1
            className="display-4 fw-bold mb-4"
            style={{
              fontFamily: "'Poppins', sans-serif",
              textShadow: "2px 2px 8px rgba(0,0,0,0.6)",
            }}
          >
            Smart & Secure Parking 
          </h1>
          <p
            className="lead mb-4"
            style={{ textShadow: "1px 1px 6px rgba(0,0,0,0.7)" }}
          >
            Book your parking slot in real-time, manage reservations, and enjoy a hassle-free
            experience.
          </p>
          <div>
            <Button
              style={{ backgroundColor: "#DCD0A8", borderColor: "#DCD0A8", color: "#004030" }}
              size="lg"
              href="/register"
              className="me-3"
            >
              Get Started
            </Button>
            <Button variant="outline-light" size="lg" href="/login">
              Login
            </Button>
          </div>
        </Container>
      </section>

      {/* About Section */}
      <section id="about" style={{ backgroundColor: "#DCD0A8",minHeight:"30vh" }} className="py-5">
        <Container>
          <h2 className="text-center mb-4 text-dark">About the System</h2>
          <p className="text-center text-dark fs-5">
            The Parking Slot Booking System makes parking smarter, faster, and more reliable.
            Users can book slots, manage vehicles, and make secure payments, while facility
            managers get powerful tools for slot management, pricing, and analytics.
          </p>
        </Container>
      </section>

      {/* Features Section */}
      <section id="features" style={{ backgroundColor: "#FFF9E5" }} className="py-5">
        <Container>
          <h2 className="text-center mb-5 text-dark">Key Features</h2>
          <Row className="g-4">
            {[
              { icon: <FaMapMarkedAlt />, title: "Real-time Availability" },
              { icon: <FaCreditCard />, title: "Secure Payments" },
              { icon: <FaLock />, title: "Role-Based Access" },
              { icon: <FaUserCog />, title: "User Profiles" },
              { icon: <FaBell />, title: "Smart Notifications" },
              { icon: <FaCar />, title: "Facility Navigation" },
            ].map((feature, index) => (
              <Col key={index} md={4} sm={6}>
                <div className="text-center p-4 border rounded shadow-sm h-100 bg-white">
                  <div className="text-success fs-1 mb-3">{feature.icon}</div>
                  <h5>{feature.title}</h5>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        style={{ backgroundColor: "#004030", color: "white" }}
        className="text-center py-4"
      >
        <Container>
          <p className="mb-1">© 2025 Parking Slot Booking System</p>
          <small>Contact: support@parkingsystem.com | +91 98765 43210</small>
        </Container>
      </footer>
    </div>
  );
};

export default LandingPage;

