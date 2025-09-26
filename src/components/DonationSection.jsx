import React from "react";
import "./donationSection.css";

function DonationSection() {
  return (
    <div className="donation-container">
      {/* Section Title */}
      <div className="donation-title text-center">
        <p className="donation-subtitle">Make a Donation</p>
        <h4 className="donation-heading">Donate Us To Help</h4>
      </div>

      <div className="donation-row">
        {/* Card 1 */}
        <div className="donation-col">
          <div className="donation-card">
            <div className="donation-thumb">
              <img src="assets/img/donation/5.jpg" alt="Protecting Children" />
            </div>
            <div className="donation-body">
              <h5>
                <a href="donation.html">Protecting Children</a>
              </h5>
              <p>
                Temple is place where hindu worship consectetur adipisicing elit,
                sed do
              </p>

              <div className="donation-progress">
                <div className="progress-content">
                  <p>Raised: $52,384</p>
                  <p>Goal: $85,000</p>
                </div>
                <div className="progress-bar-wrapper">
                  <div
                    className="progress-bar-fill"
                    style={{ width: "84%" }}
                  ></div>
                </div>
              </div>

              <a href="donation.html" className="donation-btn">
                Donate
              </a>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="donation-col">
          <div className="donation-card">
            <div className="donation-thumb">
              <img src="assets/img/donation/6.jpg" alt="Donate NGOs" />
            </div>
            <div className="donation-body">
              <h5>
                <a href="donation.html">Donate Ngos</a>
              </h5>
              <p>
                Temple is place where hindu worship consectetur adipisicing elit,
                sed do
              </p>

              <div className="donation-progress">
                <div className="progress-content">
                  <p>Raised: $49,444</p>
                  <p>Goal: $78,000</p>
                </div>
                <div className="progress-bar-wrapper">
                  <div
                    className="progress-bar-fill"
                    style={{ width: "65%" }}
                  ></div>
                </div>
              </div>

              <a href="donation.html" className="donation-btn">
                Donate
              </a>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="donation-col">
          <div className="donation-card">
            <div className="donation-thumb">
              <img src="assets/img/donation/7.jpg" alt="Feed Poors" />
            </div>
            <div className="donation-body">
              <h5>
                <a href="donation.html">Feed Poors</a>
              </h5>
              <p>
                Temple is place where hindu worship consectetur adipisicing elit,
                sed do
              </p>

              <div className="donation-progress">
                <div className="progress-content">
                  <p>Raised: $78,334</p>
                  <p>Goal: $96,400</p>
                </div>
                <div className="progress-bar-wrapper">
                  <div
                    className="progress-bar-fill"
                    style={{ width: "94%" }}
                  ></div>
                </div>
              </div>

              <a href="donation.html" className="donation-btn">
                Donate
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DonationSection;
