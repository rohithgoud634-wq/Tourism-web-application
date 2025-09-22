
import React from "react";
import { Container, Row, Col, Card, Button, Image } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const reviews = [
  {
    name: "Jessica Warren",
    text: "Absolutely loved the seamless booking experience and friendly support. Highly recommend this travel agency!",
    rating: 5,
  },
  {
    name: "David Kim",
    text: "The curated tours were perfectly planned and offered authentic local experiences. Great team!",
    rating: 4,
  },
  {
    name: "Sophia Lee",
    text: "Professional, attentive, and truly passionate about travel. Made my trip unforgettable.",
    rating: 5,
  },
];

function StarRating({ rating }) {
  return (
    <div style={{ color: "#8f5cfcff", fontSize: "1.2rem" }}>
      {"★★★★★☆☆☆☆☆".slice(5 - rating, 10 - rating)}
    </div>
  );
}

function AboutUs() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#efefbb 0%,#d4d3dd 100%)",
        minHeight: "100vh",
        fontFamily: "'Montserrat', Arial, sans-serif",
      }}
    >
      <Container className="py-5">
        {/* About Us Section */}
        <Row className="align-items-center mb-5">
          <Col md={6}>
            <h1
              style={{
                fontWeight: 900,
                fontSize: "2.5rem",
                // background: "linear-gradient(90deg,#6a82fb,#fc5c7d)",
                // WebkitBackgroundClip: "text",
                // WebkitTextFillColor: "transparent",
                marginBottom: "1.5rem",
                color:"black"
              }}
            >
              We're Adventure Makers
            </h1>
            <p style={{ fontSize: "1.2rem", lineHeight: "1.7" }}>
              Our passion is unlocking unforgettable journeys, blending local
              expertise with innovation. Since 2015, we’ve disrupted ordinary
              travel, offering ethical, emotionally engaging experiences. Every
              trip is a story; every traveler, part of our crew.
            </p>
            <Button variant="dark" size="lg" className="mt-3 shadow">
              Contact Our Team
            </Button>
          </Col>
          <Col md={6} className="d-flex justify-content-center">
            <Image
              // roundedCircle
              // fluid
              src="https://images.pexels.com/photos/2054396/pexels-photo-2054396.jpeg"
              alt="About Us Team"
              style={{
                // border: "6px solid #fc5c7d",
                width: "400px",
                height: "280px",
                boxShadow: "0 8px 32px rgba(102,126,255,0.16)",
              }}
            />
          </Col>
        </Row>

        {/* Cards Section */}
        <Row className="mt-5 g-4">
          <Col md={4}>
            <Card
              // className="about-card h-100 text-center border-0 shadow-lg px-2 py-4"
              className="about-card h-100 text-center border-0 shadow-lg px-2 py-4 bg-white text-dark"
              style={{ borderRadius: "1.5rem" }}
            >
              <Card.Body>
                <Card.Title className="fw-bold" style={{ fontSize: "1.4rem" }}>
                  🌍 Our Mission
                </Card.Title>
                <Card.Text>
                  Connect, inspire, and empower global explorers through smart,
                  sustainable travel.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card
              className="about-card h-100 text-center border-0 shadow-lg px-2 py-4"
              style={{ borderRadius: "1.5rem" }}
            >
              <Card.Body>
                <Card.Title className="fw-bold" style={{ fontSize: "1.4rem" }}>
                  🤝 Our Team
                </Card.Title>
                <Card.Text>
                  A vibrant crew of multilingual trip leaders, creatives, and
                  tech innovators, ready to guide and inspire.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card
              className="about-card h-100 text-center border-0 shadow-lg px-2 py-4"
              style={{ borderRadius: "1.5rem" }}
            >
              <Card.Body>
                <Card.Title className="fw-bold" style={{ fontSize: "1.4rem" }}>
                  🚩 Why Travel With Us?
                </Card.Title>
                <Card.Text>
                  Personalized journeys, immersive destinations, next-gen
                  support. Adventure, comfort, and heart.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Reviews Section */}
        <section className="mt-5">
          <h2
            className="text-center fw-bold mb-4"
            style={{ fontSize: "2rem", color: "black" }}
          >
            What Our Travelers Say
          </h2>
          <Row className="g-4 justify-content-center">
            {reviews.map((review, idx) => (
              <Col key={idx} md={4}>
                <Card
                  className="h-100 shadow-lg p-3"
                  style={{ borderRadius: "1.2rem", background: "#fff" }}
                >
                  <Card.Body>
                    <Card.Text style={{ fontStyle: "italic" }}>
                      "{review.text}"
                    </Card.Text>
                    <div className="text-end">
                      <StarRating rating={review.rating} />
                      <div className="fw-bold mt-2">{review.name}</div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      </Container>

      <style>
        {`
        .about-card {
          background: linear-gradient(135deg,#fad0c4 0%, #ffd1ff 100%);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .about-card:hover {
          transform: scale(1.035) translateY(-4px);
          box-shadow: 0 12px 36px rgba(252, 92, 125, 0.2);
        }
        `}
      </style>
    </div>
  );
}

export default AboutUs;
