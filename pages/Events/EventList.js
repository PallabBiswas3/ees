import React from 'react';
import Link from 'next/link';
import eventData from '../../public/data/eventData.json';
import Navbar from "../../components/layout/Navbar";
import EventCard from '../../components/Events/EventCard';
import '../../styles/Events/Event.css';

export default function EventList() {
  return (
    <div className="events-page">
      <Navbar />
      <h1 className="events-page-title">Discover Amazing Events</h1>
      <div className="events-grid">
        {eventData.map(event => (
          <Link
            key={event.id}
            href={`/Events/EventPage?id=${event.id}`}
            style={{ textDecoration: 'none' }}
          >
            <div>
              <EventCard event={event} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
