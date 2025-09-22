import React from "react"; 
import "bootstrap-icons/font/bootstrap-icons.css"; 
import "bootstrap/dist/css/bootstrap.min.css"; 
 
function ContactUs() { 
  return ( 
    <div className="container my-5"> 
      <h2 className="text-center fw-bold">Drop Us a Line</h2> 
      <p className="text-center text-muted"> 
        We are always happy to connect and assist you with your travel needs. 
      </p> 
 
      <div className="text-center text-muted my-3"> 
        <div> 
          <i className="bi bi-geo-alt-fill"></i> Adventure City, Global 
        </div> 
        <div> 
          <i className="bi bi-envelope-fill"></i> info@touristry.com 
        </div> 
        <div> 
          <i className="bi bi-telephone-fill"></i> +1 (234) 567-890 
        </div> 
      </div> 
 
      <div className="row mt-4"> 
        <div className="col-md-6 mb-4"> 
          <div className="card p-4 shadow-sm"> 
            <h5 className="fw-bold mb-3">Contact Us</h5> 
            <form> 
              <div className="mb-3"> 
                <label className="form-label">Name</label> 
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Enter your name" 
                /> 
              </div> 
              <div className="mb-3"> 
                <label className="form-label">Email</label> 
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="your@email.com" 
                /> 
              </div> 
              <div className="mb-3"> 
                <label className="form-label">Message</label> 
                <textarea 
                  className="form-control" 
                  rows="4" 
                  placeholder="Enter question or feedback" 
                ></textarea> 
              </div> 
              <button className="btn btn-primary w-100">Submit</button> 
            </form> 
          </div> 
        </div> 
 
        <div className="col-md-6 mb-4"> 
          <div className="card p-4 shadow-sm"> 
            <h5 className="fw-bold mb-3">Reach Out to Us</h5> 
            <p className="text-muted"> 
              We would love to hear from you! Whether you have questions, 
              feedback, or need assistance planning your next adventure, our 
              team is ready to help. 
            </p> 
            <ul className="list-unstyled"> 
              <li className="mb-2"> 
                <strong>Our Office</strong> 
                <br /> 
                123 Travel Avenue, Suite 400, Adventure City, Global 56789 
              </li> 
              <li className="mb-2"> 
                <strong>Email Us</strong> 
                <br /> 
                info@touristry.com 
              </li> 
              <li> 
                <strong>Call Us</strong> 
                <br /> 
                +1 (234) 567-890 
              </li> 
            </ul> 
            <img 
              src="https://via.placeholder.com/400x200?text=Interactive+Map+Place
 holder" 
              alt="Map" 
              className="img-fluid rounded" 
            /> 
          </div> 
</div> 
</div> 
</div> 
); 
} 
export default ContactUs; 