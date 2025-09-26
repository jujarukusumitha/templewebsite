import React from "react";

function Contact() {
  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero about-hero">
        <div className="hero-content">
          <h1>About Dhabaleswar Temple</h1>
          <p>Where tradition meets devotion, offering peace and blessings to all.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="stay-informed-section">
        <h2>Connect with Us</h2>

        <div className="stay-informed-card">
          {/* Contact Info */}
          <div className="stay-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/597/597177.png" // phone/email icon
              alt="Contact Icon"
              style={{ width: "60px", marginBottom: "10px" }}
            />
            <div className="stay-text">
              <p>For Assistance, Reach Out to Our HELPLINE!</p>
              <h4>Phone: +91 9876543210</h4>
              <h4>Email: info@temple.com</h4>
            </div>
          </div>

          {/* Address Info */}
          <div className="stay-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/684/684908.png" // location icon
              alt="Address Icon"
              style={{ width: "60px", marginBottom: "10px" }}
            />
            <div className="stay-text">
              <p>Visit Us at:</p>
              <h4>Dhabaleswar Temple</h4>
              <h4>Temple Road, Odisha, India</h4>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <iframe
            title="Dhabaleswar Temple Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3819.662598834224!2d85.83185407504584!3d20.26536760374109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19f2c5c0b1b9fb%3A0x2f417a0d4db5c9f1!2sDhabaleswar%20Temple!5e0!3m2!1sen!2sin!4v1695424469843!5m2!1sen!2sin"
            width="90%"
            height="400"
            style={{ border: 0, borderRadius: "12px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
}

export default Contact;


