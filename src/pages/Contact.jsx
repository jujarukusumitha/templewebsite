import React, { useState } from "react";
import "./Contact.css";
function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    number: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  // Handle form change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple form validation
    if (!formData.firstName || !formData.email || !formData.number || !formData.message) {
      setStatus("❌ Please fill all required fields!");
      return;
    }
    // Simulate success (you can replace with EmailJS later)
    setStatus("✅ Message Sent Successfully!");
    setFormData({ firstName: "", lastName: "", email: "", number: "", message: "" });
    setTimeout(() => setStatus(""), 3000); // clear message after 3 seconds
  };
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="hero about-hero">
        <div className="hero-content">
          <h1>Contact Us</h1>
          <p>Connecting devotees with guidance, blessings, and support.</p>
        </div>
      </section>
{/* Top Info Bar */}
<section className="contact-info-bar">
  <div className="info-box">
    <div className="info-icon">
      <i className="fa-solid fa-phone"></i>
    </div>
    <div className="info-text">
      <h3>Phone Number</h3>
      <p><a href="tel:+919337287145">+91 9337287145</a></p>
       </div>
  </div>
 <div className="info-box">
    <div className="info-icon">
      <i className="fa-solid fa-envelope"></i>
    </div>
    <div className="info-text">
      <h3>Email</h3>
      <p>
        <a href="mailto:chaitanyarana4@gmail.com">chaitanyarana4@gmail.com</a>
      </p>
    </div>
  </div>
 <div className="info-box">
    <div className="info-icon">
      <i className="fa-solid fa-map-marker-alt"></i>
    </div>
    <div className="info-text">
      <h3>  Dhabaleswar Temple Address</h3>
      <p>Gurujanga, Khurda, Odisha, India, 752055</p>
    </div>
  </div>
</section>
      {/* Contact Form and Map */}
      <section className="contact-section">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="firstName"
              placeholder="Enter your first name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <input type="text"name="lastName" placeholder="Enter your last name" value={formData.lastName} onChange={handleChange} />
          </div>
          <div className="form-row">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="number"
              placeholder="Enter your number"
              value={formData.number}
              onChange={handleChange}
              required
            />
          </div>
          <textarea
  name="message"
  placeholder="Type your message here "
  value={formData.message}
  onChange={handleChange}
  maxLength={300} // 🔹 limit message to 300 characters
  required
></textarea>
{/* Character Counter */}
<p className="char-count">
  {formData.message.length}/300 characters
</p>
          <button type="submit" className="send-btn">
            Send Message
          </button>
          {status && (
            <p className={`status-message ${status.startsWith("❌") ? "error" : "success"}`}>
              {status}
            </p>
          )}
        </form>
        <div className="contact-map">
          <iframe
            title="Dhabaleswar Temple Map"
            src="https://www.google.com/maps?q=Dhabaleswar%20Temple%20Gurujanga%20Khurda%20Odisha%20India&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, borderRadius: "10px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
export default Contact;
