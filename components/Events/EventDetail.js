import React from 'react';
import styles from '../../styles/Event.module.css'; // ✅ Correct import
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function EventDetail({ event, onBack }) {
  const slides = (event.gallery && event.gallery.length > 0)
    ? event.gallery
    : [event.posterImage].filter(Boolean);

  return (
    <>
      <div className={styles["event-detail"]}>
        <header className={styles["event-detail-header"]}>
          <h1 className={styles["event-detail-title"]}>{event.eventName}</h1>
          <span className={styles["event-detail-chip"]}>{event.category}</span>
        </header>

        <div className={styles["event-detail-meta"]} aria-label="Event information">
          <div className={styles.metaItem}><Calendar size={16} /> {event.eventInfo.date}</div>
          <div className={styles.metaItem}><MapPin size={16} /> {event.eventInfo.location}</div>
          <div className={styles.metaItem}><Clock size={16} /> {event.eventInfo.time}</div>
          <div className={styles.metaItem}><Users size={16} /> {event.attendees} attendees</div>
        </div>

        <div className={styles["event-detail-swiper"]}>
          <Swiper
            modules={[Navigation, Pagination, Autoplay, A11y, Keyboard]}
            navigation
            pagination={{ clickable: true }}
            keyboard={{ enabled: true, onlyInViewport: true }}
            a11y={{
              enabled: true,
              prevSlideMessage: 'Previous slide',
              nextSlideMessage: 'Next slide',
              slideLabelMessage: 'Slide {{index}} of {{slidesLength}}'
            }}
            autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            loop
            grabCursor
          >
            {slides.map((src, idx) => (
              <SwiperSlide key={idx} aria-label={`Slide ${idx + 1} of ${slides.length}`}>
                <div className={styles["event-detail-slide"]}>
                  <img
                    src={src}
                    alt={`Event image ${idx + 1}`}
                    className={styles["event-detail-slide-img"]}
                    loading="lazy"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className={styles["event-detail-section"]}>
          <h2>Details</h2>
          <p>{event.details}</p>
        </div>

        <div className={styles["event-detail-section"]}>
          <h2>Activities</h2>
          <ul>
            {event.activities.map((activity, index) => (
              <li key={index}>{activity}</li>
            ))}
          </ul>
        </div>

        {event.gallery.length > 0 && (
          <div className={styles["event-detail-section"]}>
            <h2>Gallery</h2>
            <div className={styles["event-detail-gallery"]}>
              {event.gallery.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className={styles["event-detail-gallery-img"]}
                />
              ))}
            </div>
          </div>
        )}

        <button
          onClick={onBack}
          className={styles["event-back-button"]}
          aria-label="Back to Events"
        >
          ← Back to Events
        </button>
      </div>
    </>
  );
}
