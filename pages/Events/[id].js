import React from 'react';
import { useRouter } from 'next/router';
import eventData from '../../public/data/eventData.json';
import EventDetail from '../../components/Events/EventDetail';
import Navbar from '../../components/layout/Navbar';

export default function EventByIdPage() {
  const router = useRouter();
  const { id } = router.query;

  // Ensure id is a string and handle dynamic route readiness
  const sid = Array.isArray(id) ? id[0] : id;
  const event = eventData.find((e) => String(e.id) === String(sid || ''));

  if (!router.isReady || !event) {
    return (
      <>
        <Navbar />
        <div style={{ color: '#FFD700', textAlign: 'center', padding: '2rem' }}>Loading...</div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <EventDetail event={event} onBack={() => router.push('/Events/EventList')} />
    </>
  );
}
