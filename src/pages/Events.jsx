import React from "react";

function Events() {
  const events = [
    {
      title: "Diwali Festival",
      date: "October 20, 2025",
      description: "Celebrate the festival of lights with prayers, decorations, and community feasts."
    },
    {
      title: "Mahashivratri Celebration",
      date: "March 8, 2026",
      description: "Join us for night-long prayers, rituals, and cultural programs celebrating Lord Shiva."
    },
    {
      title: "Rath Yatra",
      date: "July 12, 2026",
      description: "Experience the grand chariot procession of Lord Jagannath with devotion and joy."
    }
    
  ];

  return (
    <div className="page">
      <section className="hero about-hero">
        <div className="hero-content">
          <h1>About Dhabaleswar Temple</h1>
          <p>Where tradition meets devotion, offering peace and blessings to all.</p>
        </div>
      </section>

      <h1>Events</h1>
      <p>Stay tuned for our upcoming religious and cultural events.</p>

      <div className="events-list">
        {events.map((event, index) => (
          <div key={index} className="event-card">
            <h2>{event.title}</h2>
            <p><strong>Date:</strong> {event.date}</p>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;
