import React from "react";
import styles from "../../styles/Events/Event.css";

const Event = () => {
  return (
    <div className="page-content">
      <div className="event-name">
        <h1>Event Name</h1>
      </div>

      <div className="content-box">
        <div className="event-info">
          <span className="info-label">Date:</span> <span className="info-value">March 25, 2025</span><br />
          <span className="info-label">Location:</span> <span className="info-value">Main Auditorium</span><br />
          <span className="info-label">Time:</span> <span className="info-value">10:00 AM - 4:00 PM</span><br />
        </div>

        <div className="poster-image">
          {/* <img src="/path/to/poster.jpg" alt="Event Poster" /> */}
        </div>

        <div className="section">
          <h2>Details</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
        </div>

        <div className="section">
          <h2>Activities</h2>
          <ul>
            <li>Workshops</li>
            <li>Interactive Sessions</li>
            <li>Competitions</li>
          </ul>
        </div>

        <div className="gallery">
          {/* <img src="/path/to/image1.jpg" alt="Gallery 1" /> */}
          {/* <img src="/path/to/image2.jpg" alt="Gallery 2" /> */}
          {/* <img src="/path/to/image3.jpg" alt="Gallery 3" /> */}
        </div>
      </div>
    </div>
  );
};

export default Event;