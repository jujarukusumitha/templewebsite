import React , { useState }from "react";
function About() {
  const [activeTab, setActiveTab] = useState("Suspension Bridge");

  const specialties = {
    "Suspension Bridge": "At Dhabaleswar Temple, we understand that great food should be available when you need it. Open from Monday: 5:00 am – 9:00 pm, Tuesday: 5:00 am – 9:00 pm, Wednesday: 5:00 am – 9:00 pm, Thursday: 5:00 am – 9:00 pm, Friday: 5:00 am – 9:00 pm, Saturday: 5:00 am – 9:00 pm, Sunday:- 4:00 am – 9:00 pm, we’re here to serve you at breakfast, lunch, and dinner, making it easy to enjoy our offerings throughout the day. Whether it’s an early start, a midday break, or an evening meal, our dedicated team is ready to welcome you with freshly prepared dishes any time you visit.",
    Spiritual: "Dhabaleswar Mandir holds immense spiritual significance, attracting countless Lord Shiva devotees, especially during major festivals. It’s a place of deep reverence, offering solace and spiritual fulfillment to its visitors.",
    Heritage: "The temple reflects Odia culture and heritage with intricate stone carvings, festivals, and rituals that have been preserved for centuries."
  };
  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero about-hero">
        <div className="hero-content">
          <h1>About Dhabaleswar Temple</h1>
          <p>Where tradition meets devotion, offering peace and blessings to all.</p>
        </div>
      </section>
            {/* about Section */}
<section className="about-card-section">
  <div className="about-card">
    <img
      src="https://your-temple-image.jpg"
      alt="Dhabaleswar Temple"
      className="about-card-img"
    />
    <div className="about-card-text">
      <h3 className="about-subtitle">ॐ A Sacred Abode of Lord Shiva</h3>
      <h2 className="about-title">About Dhabaleswar Mandir</h2>
      <p>
        Located in the vibrant heart of Gurujanga, Dhabaleswar Temple is a cherished culinary haven where tradition meets innovation. Known for its commitment to quality ingredients, delightful flavors, and exceptional service, Dhabaleswar Temple invites you to savor a dining experience like no other. The restaurant’s interior is elegantly designed to provide a cozy yet refined ambiance, with warm lighting and tasteful decor that make every meal feel special. Whether you’re here for a quick bite or a leisurely gathering, the inviting atmosphere at Dhabaleswar Temple ensures a memorable dining experience.
      </p>
        <p><strong>Architectural Marvel:</strong>Exquisite Odia architecture amidst serene natural surroundings.</p>
        <p> <strong>Festive Vibrance:</strong>Celebrated during Mahashivaratri with devotion and rituals.</p>
    </div>
  </div>
</section>
 {/* Key Highlights Section */}
<section className="highlights-card-section">
  <div className="highlights-card">
    <img
      src="https://your-temple-image.jpg"
      alt="Dhabaleswar Temple"
      className="highlights-card-img"
    />
    <div className="highlights-card-text">
      <h2 className="highlights-title">ॐ Key Highlights of Dhabaleswar Mandir</h2>
      <p>
        For those who appreciate quality food, a warm atmosphere, and attentive service, Dhabaleswar Temple in Gurujanga, Khurda is a must-visit destination. With its extensive menu, accessible location, and dedication to customer satisfaction, Dhabaleswar Temple promises an unforgettable dining experience. Whether you’re a local or a visitor, join us to discover why Dhabaleswar Temple is a favorite spot for food lovers in the area.</p>
    </div>
  </div>
</section>
{/* ✅ Our Specialties Card */}
      <section className="specialties-card">
        <h2 className="specialties-title">ॐ Our Specialties ॐ</h2>
        <div className="specialties-tabs">
          {Object.keys(specialties).map((tab) => (
            <button
              key={tab}
              className={`specialty-tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="specialties-content">
          <p>{specialties[activeTab]}</p>
        </div>
      </section>
    </div>
  );
}

export default About;


