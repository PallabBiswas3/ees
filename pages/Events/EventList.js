import React from 'react';
import Link from 'next/link';
import eventData from '../../public/data/eventData.json';
import Navbar from "../../components/layout/Navbar";
import EventCard from '../../components/Events/EventCard';
import styles from '../../styles/Event.module.css';

export default function EventList() {
  return (
    <>
      <Navbar />
      <div className={styles.eventsPage}>
        <h1 className={styles.eventsPageTitle}>Discover Amazing Events</h1>
        <div className={styles.eventsGrid}>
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
    </>
  );
}
