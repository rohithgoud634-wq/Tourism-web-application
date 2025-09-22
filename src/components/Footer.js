import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";

function Footer() {
  return (
    <>
    <style>
        {`
          .custom-footer {
            background-color: #203a43;
            color: #fff;
          }
        `}
      </style>
    <footer className="text-center py-4  mt-0 custom-footer">
      <p className="mb-0 fw-bold text-white">Touristry</p>
      <p className="text-white small mb-0 ">
        © 2025 Touristry. All rights reserved.
      </p>
    </footer>
    </>
  );
}

export default Footer;