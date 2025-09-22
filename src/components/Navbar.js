


import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css"; 

function Navbar() {
  const navigate = useNavigate();

  

  return (
    <>
    <style>
        {`
          .custom-navbar {
            background-color: #203a43;
            color: #fff;
          }
        `}
      </style>
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark" >
      <div className="container">
      
        <div className="d-flex align-items-center">
         <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
         <h6
          className="fw-bold"
          style={{
            fontFamily: "'Great Vibes', cursive",
            fontSize: "2rem",
            color: "white",
          }}
        >
          Touristry
        </h6>
        </div>
       
          <div className="collapse navbar-collapse" id="navbarNav">
       
          <ul className="navbar-nav ms-auto ">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/aboutus">AboutUs</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/services">Services</Link>
            </li>
            
            <li className="nav-item">
              <Link className="nav-link text-white" to="/contactus">ContactUs</Link>
            </li>
             </ul>
            </div>
            </div>
           
           
       <div className="btn-group m-3">
      <button
        className="btn btn-primary dropdown-toggle"
        type="button"
        data-bs-toggle="dropdown"
        
        aria-expanded="false"
      >
        Packages
      </button>
      <ul className="dropdown-menu">
        <li>
          <button className="dropdown-item" onClick={() => navigate("/north")}>
           North
          </button>
        </li>
        <li>
          <button className="dropdown-item" onClick={() => navigate("/south")}>
            South
          </button>
        </li>
        
      </ul>
    </div>
    </nav>
    </>
  );
}

export default Navbar;