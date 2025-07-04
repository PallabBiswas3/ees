import React from 'react';
import '../../styles/Events/Event.css';

export default function EventDetail({ event, onBack }) {
  return (
    <>
      <button onClick={onBack} className="event-back-button">
        ← Back to Events
      </button>

      <div className="event-detail">
        <h1 className="event-detail-title">{event.eventName}</h1>

        <div className="event-detail-info">
          <div><strong>Date:</strong> {event.eventInfo.date}</div>
          <div><strong>Location:</strong> {event.eventInfo.location}</div>
          <div><strong>Time:</strong> {event.eventInfo.time}</div>
          <div><strong>Category:</strong> {event.category}</div>
          <div><strong>Expected Attendees:</strong> {event.attendees}</div>
        </div>

        <img src={event.posterImage} alt="Event Poster" className="event-detail-poster" />

        <div className="event-detail-section">
          <h2>Details</h2>
          <p>{event.details}</p>
        </div>

        <div className="event-detail-section">
          <h2>Activities</h2>
          <ul>
            {event.activities.map((activity, index) => (
              <li key={index}>{activity}</li>
            ))}
          </ul>
        </div>

        {event.gallery.length > 0 && (
          <div className="event-detail-section">
            <h2>Gallery</h2>
            <div className="event-detail-gallery">
              {event.gallery.map((img, i) => (
                <img key={i} src={img} alt={`Gallery ${i+1}`} className="event-detail-gallery-img" />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
