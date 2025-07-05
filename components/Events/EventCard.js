import React from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import '../../styles/Events/Event.css';

export default function EventCard({ event, onClick }) {
  return (
    <div className="event-card" onClick={onClick}>
      <div className="event-card-image-wrapper">
        <img
          src={event.posterImage}
          alt={event.eventName}
          className="event-card-image"
          loading="lazy"
        />
        <div className="event-card-category">{event.category}</div>
      </div>
      <div className="event-card-content">
        <h3 className="event-card-title">{event.eventName}</h3>
        <div className="event-card-info">
          <span><Calendar size={16} /> {event.eventInfo.date}</span>
          <span><MapPin size={16} /> {event.eventInfo.location}</span>
        </div>
        <div className="event-card-info">
          <span><Clock size={16} /> {event.eventInfo.time}</span>
          <span><Users size={16} /> {event.attendees} attendees</span>
        </div>
        <p className="event-card-description">{event.details}</p>
        <div className="event-card-action">
          <span>View Details</span>
          <ArrowRight size={16} />
        </div>
      </div>
    </div>
  );
}
