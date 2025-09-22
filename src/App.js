import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import ContactUs from './components/ContactUs';

import Services from './components/Services';
import North from './components/North';
import South from './components/South';


import "bootstrap/dist/js/bootstrap.bundle.min.js";



function App() {
  
  return (
    
     <Router>
      
         <Navbar /> 
        
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contactus" element={<ContactUs />} />
             
              <Route path="/north" element={<North />} />
               <Route path="/south" element={<South />} />
                
            
             
          </Routes>
          
         <Footer /> 
      
    </Router>
  );
}

export default App;