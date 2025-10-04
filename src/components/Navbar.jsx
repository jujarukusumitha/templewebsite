import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    setIsHeroInView(true); 
    const target = document.querySelector(".hero");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsHeroInView(entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );

    if (target) observer.observe(target);

    return () => {
      if (target) observer.unobserve(target);
    };
  }, [location.pathname]);

  return (
    <nav className={`navbar ${isHeroInView ? "transparent" : "colored"}`}>
      
      <h2 className="logo"> 🛕Dhabaleswar Temple</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About </Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/contact">Contact</Link></li>
         <li><Link to="/donation">Donation</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
