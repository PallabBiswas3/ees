import React from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import styles from '../../styles/Event.module.css'; 

export default function EventCard({ event, onClick }) {
  return (
    <div
      className={styles['event-card']}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${event.eventName}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      <div className={styles['event-card-image-wrapper']}>
        <img
          src={event.posterImage}
          alt={event.eventName}
          className={styles['event-card-image']}
          loading="lazy"
        />
        <div className={styles['event-card-category']}>{event.category}</div>
      </div>
      <div className={styles['event-card-content']}>
        <h3 className={styles['event-card-title']}>{event.eventName}</h3>
        <div className={styles['event-card-info']}>
          <span><Calendar size={16} /> {event.eventInfo.date}</span>
          <span><MapPin size={16} /> {event.eventInfo.location}</span>
        </div>
        <div className={styles['event-card-info']}>
          <span><Clock size={16} /> {event.eventInfo.time}</span>
          <span><Users size={16} /> {event.attendees} attendees</span>
        </div>
        <p className={styles['event-card-description']}>{event.details}</p>
        <div className={styles['event-card-action']} aria-hidden="true">
          <span>View Details</span>
          <ArrowRight size={16} />
        </div>
      </div>
    </div>
  );
}
