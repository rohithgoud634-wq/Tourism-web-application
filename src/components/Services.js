import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  
  Container,
  Row,
  Col,
  Card,
  Button,
} from "react-bootstrap";
import "./services.css"; // Import custom styles here

const services = [
  {
    title: "Guided Tours",
    description:
      "Explore top destinations with expert guides and flexible itineraries.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Hotel Booking",
    description:
      "Book quality hotels at the best rates with instant confirmation.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Airport Transfers",
    description:
      "Hassle-free and reliable airport transport for every traveler.",
    image:
      "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Local Transport",
    description:
      "Comfortable local transportation options: cars, bikes, shuttles to help you get around easily.",
    image:
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Professional Cameraman",
    description:
      "Capture your travel memories with a skilled cameraman accompanying your journey.",
    image:
      "https://images.unsplash.com/photo-1482062364825-616fd23b8fc1?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Caretaker for Elderly Travelers (Chargeable)",
    description:
      "Special care and assistance for senior travelers, ensuring safe and comfortable trips. Additional charges apply.",
    image:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "24/7 Customer Support and Emergency Help",
    description:
      "Round-the-clock support for all your travel needs and assistance during emergencies.",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Tourism Packages",
    description:
      "Discover Paradise with Our All-Inclusive Tour Package!",
    image:
      "https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg",
  },
];

export default function Services() {
  return (
    <>
      
      <div className="hero-section">
        <h1>Our Travel Services</h1>
       
      </div>
      <Container className="mb-5">
        <Row>
          {services.map((service, idx) => (
            <Col
              md={6}
              lg={4}
              key={idx}
              className="mb-4 d-flex align-items-stretch"
            >
              <Card className="service-card">
                <Card.Img
                  variant="top"
                  src={service.image}
                  alt={service.title}
                />
                <Card.Body>
                  <Card.Title style={{ fontWeight: 700, fontSize: "1.15rem" }}>
                    {service.title}
                  </Card.Title>
                  <Card.Text>{service.description}</Card.Text>
                  <Button
                    variant="outline-primary"
                    style={{
                      borderRadius: "30px",
                      borderWidth: 2,
                      fontWeight: 600,
                      fontSize: "1rem",
                    }}
                  >
                    View More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      
    </>
  );
}