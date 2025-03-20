"use strict";
"use client";
import React, { useEffect, useState } from "react";
import styles from "../../styles/Events/Event.css";

const Event = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("/data/eventData.json")
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error("Failed to load events:", err));
  }, []);

  if (!events.length) return <div className="page-content">Loading...</div>;

  return (
    <div className="page-content">
      {events.map((eventData, idx) => (
        <div key={idx} className="event-section">
          <div className="event-name">
            <h1>{eventData.eventName}</h1>
          </div>

          <div className="content-box">
            <div className="event-info">
              <span className="info-label">Date:</span> <span className="info-value">{eventData.eventInfo.date}</span><br />
              <span className="info-label">Location:</span> <span className="info-value">{eventData.eventInfo.location}</span><br />
              <span className="info-label">Time:</span> <span className="info-value">{eventData.eventInfo.time}</span><br />
            </div>

            <div className="poster-image">
              {eventData.posterImage && <img src={eventData.posterImage} alt="Event Poster" />}
            </div>

            <div className="section">
              <h2>Details</h2>
              <p>{eventData.details}</p>
            </div>

            <div className="section">
              <h2>Activities</h2>
              <ul>
                {eventData.activities.map((activity, index) => (
                  <li key={index}>{activity}</li>
                ))}
              </ul>
            </div>

            <div className="gallery">
              {eventData.gallery.map((image, index) => (
                <img key={index} src={image} alt={`Gallery ${index + 1}`} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Event;