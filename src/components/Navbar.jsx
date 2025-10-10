import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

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

  const getLinkClass = (path) => (
    location.pathname === path ? "active" : ""
  );

  return (
    <nav className={`navbar ${isHeroInView ? "transparent" : "colored"}`}>
      <h2 className="logo"> 🛕Dhabaleswar Temple</h2>
      <ul>
        <li><Link to="/" className={getLinkClass("/")}>Home</Link></li>
        <li><Link to="/about" className={getLinkClass("/about")}>About</Link></li>
        <li><Link to="/events" className={getLinkClass("/events")}>Events</Link></li>
        <li><Link to="/gallery" className={getLinkClass("/gallery")}>Gallery</Link></li>
        <li><Link to="/contact" className={getLinkClass("/contact")}>Contact</Link></li>
        <li><Link to="/donation" className={getLinkClass("/donation")}>Donation</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
