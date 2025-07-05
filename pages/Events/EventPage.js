import React from 'react';
import { useRouter } from 'next/router';
import eventData from '../../public/data/eventData.json';
import EventDetail from '../../components/Events/EventDetail';
import styles from '../../styles/Event.module.css';

export default function EventPage() {
  const router = useRouter();
  const { id } = router.query;

  const event = eventData.find(e => String(e.id) === id);

  if (!event) {
    return <div style={{ color: '#FFD700', textAlign: 'center', padding: '2rem' }}>Loading...</div>;
  }

  return <EventDetail event={event} onBack={() => router.push('/Events/EventList')} />;
}
