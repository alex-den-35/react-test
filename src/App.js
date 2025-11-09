import logo from './logo.svg';
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes , Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import Video from './Video';
import Images from './Images';










function App() {
  return (
    // <div className="App">
    //    <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header> 
    //   <Navbar />
    // </div>
    <Router>
      <Navbar />               {/* ← Navbar is always visible */}
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/video" element={<Video />} />
          <Route path="/images" element={<Images />} />
          <Route path="*" element={<h2 className="text-center">404 – Not Found</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
