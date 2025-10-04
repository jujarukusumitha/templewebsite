import React, { useState } from "react";
import image from '../assest/image.jpg';
import { GiPrayer } from "react-icons/gi";
import { FaPrayingHands } from "react-icons/fa";
import { FaHandHoldingHeart } from "react-icons/fa";
import templeInside from '../assest/templeInside.jpg'
import flowerPattern from '../assest/flower-pattern.svg';
/*import DonationSection from "../components/DonationSection";*/
import HomeGallery from "../components/HomeGallery";




function Home() {
    const [filter, setFilter] = useState("All");
     const [selectedFestival, setSelectedFestival] = useState(null);
      const [showDonation, setShowDonation] = useState(false); // Donation Modal State
  const festivals = [
    { name: "Bada Osha",
      category: "Bada Osha",
      description: `Bada Osha is one of the most important festivals dedicated to Lord Shiva, celebrated with great devotion at Dhabaleswar Temple. Observed on the Kartika Purnima (full moon day of the Kartika month), thousands of devotees take part in the rituals.

🌿 Sacred Fasting & Puja – Devotees observe day-long fasts and perform prayers for prosperity, health, and family well-being.

🪔 Special Aarti & Bhajans – The temple resonates with chants, devotional songs, and lighting of lamps.

🍛 Mahaprasad Offering – Devotees prepare and offer a unique dish made with rice, dal, and vegetables to Lord Shiva, later shared as prasad.

🌉 Cultural Gatherings – Large crowds gather near the temple, and the suspension bridge becomes a focal point of devotion and festivity.

✨ Bada Osha is believed to fulfill the wishes of devotees and bring divine blessings for peace, prosperity, and protection.`
  },
    {
      name: "Dola Purnima",
      category: "Dola Purnima",
      description:
        `Dola Purnima is one of the most vibrant and joyous festivals in Odisha, dedicated to the worship of Lord Krishna and Radha. It is observed on the full moon day of the Falgun month and is often linked with the celebration of Holi.

🌸 Swing Festival – Idols of Lord Krishna and Radha are placed on beautifully decorated swings (Dolas) and carried in grand processions across villages and towns. Devotees gather to sing bhajans and dance with devotion.

🎨 Colors of Devotion – Just like Holi, devotees smear each other with gulal (colored powders), symbolizing love, joy, and the divine play (Leela) of Lord Krishna.

📿 Ritual Worship – Special pujas are performed in temples where Radha and Krishna are adorned with flowers, new clothes, and ornaments. Offerings of sweets and fruits are made.

🥁 Cultural Celebrations – Traditional music, kirtans, and dance performances bring communities together, celebrating both spirituality and festivity.

✨ Dola Purnima represents the bond of love and devotion between Radha and Krishna, spreading joy, harmony, and togetherness among devotees.`
},
    {
      name: "Kartika Purnima",
      category: "Kartika Purnima",
      description:
        `Kartika Purnima is one of the holiest days in the Hindu calendar, celebrated on the full moon day of the Kartika month. It marks the conclusion of the sacred Kartika Masa, which is considered highly auspicious for spiritual practices and devotion.

🪔 Ritual Bath & Worship – Devotees take holy dips in rivers or ponds early in the morning, believed to cleanse sins and bring divine blessings. Special pujas are offered to Lord Shiva and Lord Vishnu.

🌟 Lighting of Lamps – The festival is also called “Boita Bandana” in Odisha, where people float small boats made of banana bark or paper with lamps and diyas, commemorating ancient maritime traditions.

📿 Fasting & Charity – Many devotees observe fasting, offer food to the needy, and engage in acts of charity, as Kartika Masa is known as the month of devotion and spiritual upliftment.

🎶 Cultural Significance – Folk songs, devotional music, and temple rituals fill the atmosphere with spirituality and joy.

✨ Kartika Purnima is believed to bestow peace, prosperity, and liberation, making it one of the most sacred observances for devotees across Odisha and India.`
},
    {
      name: "Mahashivaratri",
      category: "Mahashivaratri",
      description:
        `Mahashivaratri, meaning "The Great Night of Shiva," is one of the most sacred festivals dedicated to Lord Shiva. It is celebrated with deep devotion, fasting, prayers, and night-long chanting of sacred mantras.

🕉️ Fasting & Vigil – Devotees observe strict fasts and stay awake throughout the night, performing prayers and meditations to seek Lord Shiva's blessings.

🌺 Rudrabhishekam & Puja – Special rituals like Rudrabhishekam, offering water, milk, and Bilva leaves to Shiva Lingam, are conducted in temples and homes.

📿 Chanting & Meditation – Devotees chant "Om Namah Shivaya" and meditate to attain spiritual growth, inner peace, and liberation from sins.

🎶 Cultural & Temple Events – Temples are decorated with flowers and lights, and devotional music and bhajans fill the atmosphere, creating a spiritually uplifting experience.

✨ Mahashivaratri symbolizes the victory of light over darkness and ignorance, and is believed to bring prosperity, divine blessings, and spiritual awakening to all devotees.`
},
    {
      name: "Pausha Purnima",
      category: "Pausha Purnima",
      description:
       `Pausha Purnima is celebrated on the full moon day of the Pausha month and is considered highly auspicious for spiritual practices and devotion.
🪔 Holy Dips & Worship – Devotees take sacred baths in rivers or ponds early in the morning, believed to cleanse sins and invite divine blessings. Special pujas are offered to deities to seek prosperity and peace.
📿 Fasting & Charity – Many observe fasting and engage in charitable acts, such as distributing food and essentials to the needy, emphasizing devotion and generosity.
🌟 Lighting & Rituals – Lamps are lit in homes and temples, and rituals are performed with offerings of flowers, fruits, and sweets.
🎶 Cultural & Spiritual Activities – Devotional songs, bhajans, and temple ceremonies fill the day with a spiritually uplifting atmosphere.
✨ Pausha Purnima is believed to bestow peace, prosperity, and spiritual merit, making it a revered occasion for devotees across India.`
}
  ];
  
  const filteredFestivals =
    filter === "All" ? festivals : festivals.filter((f) => f.category === filter);
  return (
    <div >
      {/* Hero  Section*/}
      <section className="hero">
         <div className="hero-content">
        <h1> Welcome to Dhabaleshwar Temple </h1>
        <p>A Sacred Island of Lord Shiva, Where Faith Meets Serenity</p>
        <p>Experience spirituality, devotion, and culture.</p>
        <div className="hero-buttons">
        <a href="/about" className="hero-btn">Learn More</a>
            </div>
        </div>
      </section>
      {/* Donation Modal */}
      {showDonation && (
        <div className="modal" onClick={() => setShowDonation(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={() => setShowDonation(false)}>
              &times;
            </span>
            <h2>Support Our Temple 🙏</h2>
            <p>Your generous donation helps us serve the community and maintain temple activities.</p>

            <form className="donation-form">
              <label>Full Name:</label>
              <input type="text" placeholder="Enter your name" required />

              <label>Email:</label>
              <input type="email" placeholder="Enter your email" required />

              <label>Donation Amount (₹):</label>
              <input type="number" placeholder="Enter amount" required />

              <button type="submit" className="donate-submit-btn">Proceed to Donate</button>
            </form>
          </div>
        </div>
      )}

      {/* Intro Section */}
<section className="intro-card-section">
  <div className="intro-card">
    <img
      src={image}
      alt="Dhabaleswar Temple"
      className="intro-card-img"
    />
    <div className="intro-card-text">
      <h3 className="intro-subtitle">ॐ A Divine Retreat on Mahanadi's Island</h3>
      <h2 className="intro-title">Dhabaleswar Temple in Gurujanga, Khurda</h2>
      <p>
        Located in the vibrant heart of <strong>Gurujanga</strong>, 
        <strong> Dhabaleswar Temple</strong> is a cherished spiritual 
        haven where tradition meets devotion. Known for its commitment 
        to cultural values, divine blessings, and community service, 
        <strong> Dhabaleswar Temple</strong> invites you to experience 
        spirituality like no other. The temple is designed to provide 
        a serene yet powerful ambiance, where every visit feels special 
        and divine.
      </p>
    </div>
  </div>
</section>
      {/* Services */}
      <section className="services">
         <img className="flower-bg1" src={flowerPattern} alt="diya-image"/>
     <img className="flower-bg2" src={flowerPattern} alt="diya-image"/>
  <h2 className="services-heading">ॐ Our Services ॐ</h2>
  <div className="card-container">
    <div className="card">
      <h3><GiPrayer size={30}/> Daily Pooja</h3>
      <p>Join our sacred morning and evening rituals every day.</p>
      <p> Experience Aarti, Bhajans & Prasad with fellow devotees.</p>
      <p>Seek peace, blessings, and spiritual harmony daily.</p>
    </div>
    <div className="card">
      <h3><FaPrayingHands size={30} /> Special Rituals</h3>
      <p>Book sacred poojas for Satyanarayan, Griha Pravesh, Navagraha Shanti, Weddings, Birthdays & Anniversaries.</p>
      <p> Invoke divine blessings for health, prosperity, and family harmony.</p>
    </div>
    <div className="card">
      <h3><FaHandHoldingHeart size={30} /> Community Service</h3>
      <p>Join cultural & social events that bring people together.</p>
      <p>Contribute to welfare programs, seva, and celebrations.</p>
    </div>
  </div>
</section>

{/* Operating Hours Section as a Card */}

<section className="hours-section">
  <div className="hours-card">
  
        <div className="hours-card-image">
      <img
        src={templeInside}
        alt="Dhabaleswar Temple Operating Hours"
      />
    </div>
    <div className="hours-card-text">
      <h2>ॐ Operating Hours ॐ</h2>
      <p>
        A Sacred Journey of Prayer and Worship at<strong> Dhabaleswar Temple </strong>
        Experience Divine Peace and Blessings.
        Whether it’s an early morning prayer or evening worship, our temple is
        ready to serve you with divine blessings at every moment.
      </p>
      {/* Temple Opening & Closing Times */}
      <h3>Temple Timings</h3>
      <ul>
        <li>Morning Opening: 5:00 am</li>
        <li>Afternoon Closing: 2:00 pm</li>
        <li>Evening Opening: 5:00 pm</li>
        <li>Evening Closing: 9:00 pm</li>
      </ul>
      {/* Puja / Arti Schedule */}
      <h3>Puja Schedule</h3>
      <ul>
        <li>Morning Arti: 5:00 am – 5:30 am</li>
        <li>Afternoon Puja: 12:30 pm – 1:00 pm</li>
        <li>Evening Arti: 6:00 pm – 6:30 pm</li>
      </ul>
      
    </div>
  </div>
</section>
 {/* Festivals Section with Buttons */}
<section className="festivals">
    <img className="flower-bg1" src={flowerPattern} alt="diya-image"/>
     <img className="flower-bg2" src={flowerPattern} alt="diya-image"/>
  <h2>ॐ Our Festival Pujas ॐ</h2>
  {/* Buttons */}
  <div className="festival-buttons">
    {["All", "Bada Osha", "Dola Purnima", "Kartika Purnima", "Mahashivaratri", "Pausha Purnima"].map(
      (btn) => (
        <button
          key={btn}
          className={filter === btn ? "active" : ""}
          onClick={() => setFilter(btn)}
        >
          {btn}
        </button>
      ))}
  </div>
  {/* Festival Cards */}
  <div className="card-container">
    {filteredFestivals.map((f) => (
      <div className="card" key={f.name}>
        <h3><FaPrayingHands/> {f.name}</h3>
      {/* Only show one short line */}
       <p>{f.description.split(".")[0]}...</p>
              <button onClick={() => setSelectedFestival(f)}>
                View Details
              </button>
      </div>
    ))}
  </div>
</section>

{/* Stay Informed Section */}
{/* Festival Modal */}
      {selectedFestival && (
        <div className="modal" onClick={() => setSelectedFestival(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="close" onClick={() => setSelectedFestival(null)}>
              &times;
            </span>
            <h2>{selectedFestival.name}</h2>
            <p>{selectedFestival.description}</p>
          </div>
        </div>
      )}
      
      {/* Gallery Section */}
      <HomeGallery />

<section className="stay-informed-section">
  <h3>ॐ STAY INFORMED AND INSPIRED ॐ</h3>
  <h2>Connect with Us</h2>

  <div className="stay-informed-card">
    
    {/* Contact Part */}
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

    {/* donation section */}
    {/* <DonationSection/> */}

    {/* Address Part */}
    <div className="stay-center">
      <img
         src="https://cdn-icons-png.flaticon.com/512/684/684908.png" // location icon
              alt="Address Icon"
        style={{ width: "60px", marginBottom: "10px" }}
      />
      <div className="stay-text">
        <p>Visit Us at:</p>
        <h4>Dhabaleswar Temple</h4>
        <h4>Gurujanga, Khurda, Odisha, India</h4>
      </div>
    </div>

  </div>
</section>

    </div>
  );
}
export default Home;

