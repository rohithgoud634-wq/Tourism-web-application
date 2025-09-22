import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { ReactTyped } from "react-typed";
import { FaUserCheck, FaHeadset, FaTag } from "react-icons/fa";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";


export default function Home() {
const navigate = useNavigate();
 const goToContact = () => {
    navigate("/contactus"); // navigates to About page
  };
  

  return (
    <div>
    {/* Video Section */}
      <section className="position-relative w-100" style={{ height: "70vh", overflow: "hidden" }}>
        <video
          src="https://videos.pexels.com/video-files/6587044/6587044-uhd_2560_1440_30fps.mp4" // replace with your video
          autoPlay
          loop
          muted
          playsInline
          className="w-100 h-100 object-fit-cover"
        ></video>

        {/* Overlay */}
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25"></div>

        {/* Text Overlay with Typing Effect */}
        <div className="position-absolute top-50 start-50 translate-middle text-center text-white px-3">
          <h1 className="display-4 fw-bold">
            <ReactTyped
              strings={[
                "Explore the Country with Touristry",
                "Discover Breathtaking Landscapes",
                "Unforgettable Adventures Await",
              ]}
              typeSpeed={60}
              backSpeed={40}
              loop
            />
          </h1>
          <p className="lead mt-3">Travel made simple, fun, and memorable.</p>
         
        </div>
      </section>
      {/* Popular Destinations */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Popular Destinations</h2>
          <p className="text-muted mb-5">
            Discover incredible places that will inspire your next journey.
          </p>
          <div className="row g-4">
            {[
              {
                img: "https://i.ytimg.com/vi/UPRKkSU5_40/maxresdefault.jpg",
                title: "Hyderabad, Telangana",
                desc: "Experience the City of Love with its iconic Eiffel Tower and charming cafes.",
                 
              },
              {
                img: "https://milesexpedition.com/wp-content/uploads/2021/10/Dal-Lake.jpg",
                title: "srinagar, Jammu and Kashmir",
                desc: "Explore a fascinating blend of ancient traditions and modern city life.",
              },
              {
                img: "https://images.pexels.com/photos/4134644/pexels-photo-4134644.jpeg",
                title: "Mysore,Karnataka",
                desc: "Relax on pristine beaches and discover lush rice paddies and temples.",
              },
            ].map((card, i) => (
              <div className="col-md-4" key={i}>
                <div className="card h-100 shadow border-0">
                  <img
                    src={card.img}
                    className="card-img-top"
                    alt={card.title}
                  />
                  <div className="card-body">
                    <h5 className="fw-bold">{card.title}</h5>
                    <p className="text-muted">{card.desc}</p>
                    <a
                      href="#"
                      className="text-primary fw-semibold text-decoration-none"
                    
                    >
                      Explore
                    </a>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Why Choose Us?</h2>
          <p className="text-muted mb-5">
            We are dedicated to making your travel dreams a reality.
          </p>
          <div className="row g-4">
            {[
              {
                title: "Personalized Service",
                desc: "Our expert travel agents craft custom itineraries tailored to your interests and budget.",
                 icon: <FaUserCheck size={40} className="text-primary" />,
              },
              {
                title: "24/7 Support",
                desc: "We're here for you every step of the way, no matter where your travels take you.",
                 icon: <FaHeadset size={40} className="text-success" />,
              },
              {
                title: "Best Price Guarantee",
                desc: "We offer competitive prices and exclusive deals, ensuring you get the best value.",
                 icon: <FaTag size={40} className="text-warning" />,
              },
            ].map((f, i) => (
              <div className="col-md-4" key={i}>
                <div className="p-4">
                
                   <div className="bg-light rounded-circle d-inline-flex p-4 mb-3 justify-content-center align-items-center">
                  {f.icon}
                  </div>
                  <h5 className="fw-bold">{f.title}</h5>
                  <p className="text-muted">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-primary text-white py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready for Your Next Adventure?</h2>
          <p className="mb-4">Let our travel experts help you create the perfect itinerary tailored to your interests and preferences.</p>
          
          <div className="d-flex justify-content-center gap-3">
        
        <button
          className="btn btn-light btn-lg shadow rounded-pill"
          
        >
          Plan My Trip
        </button>

        {/* Contact Expert Button */}
        <button
          className="btn btn-light btn-lg shadow rounded-pill"
          onClick={goToContact}
          
        >
         Contact Expert
       </button>
       </div> 
        </div>
      </section>
      </div>
    
  );
}