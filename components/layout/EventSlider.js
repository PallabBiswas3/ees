import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, Keyboard, A11y, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import styles from "../../styles/Slider.module.css";

const events = [
  {
    title: "DeepTech Dialogues",
    desc: "Unravel tomorrow’s tech—AI, robotics, and smart grids—through expert-led conversations and live demos.",
  },
  {
    title: "Innovation Carnival",
    desc: "Showcase your creativity! Experience student projects, interactive tech exhibits, and visionary keynotes.",
  },
  {
    title: "CodeStorm Hackathon",
    desc: "Team up, race the clock, and build smart solutions with microcontrollers, sensors, and real-world data.",
  },
  {
    title: "Industry Immersion",
    desc: "Step inside advanced electrical plants and automation hubs. Learn from the pros, on site.",
  },
  {
    title: "AI Meets EE Bootcamp",
    desc: "Master Python, MATLAB, and embedded platforms to bring machine learning to electrical engineering.",
  },
  {
    title: "Welcome Fiesta",
    desc: "Kickstart your journey! Get mentorship, explore electives, and discover endless opportunities at EES.",
  },
];


export default function EventSlider() {
  return (
    <div className={styles["landing-sliderContainer"]}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay, Keyboard, A11y, EffectCoverflow]}
        aria-label="Upcoming events carousel"
        loop
        grabCursor
        effect="coverflow"
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 150,
          modifier: 1,
          slideShadows: true,
          scale: 0.85
        }}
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
        breakpoints={{
          0: { 
            slidesPerView: 1,
            spaceBetween: 20,
            centeredSlides: true,
            coverflowEffect: {
              rotate: 20,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: true,
              scale: 0.85
            }
          },
          768: { 
            slidesPerView: 3,
            spaceBetween: 20,
            centeredSlides: true,
            coverflowEffect: {
              rotate: 20,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: true,
              scale: 0.85
            }
          },
          1024: { 
            slidesPerView: 3,
            spaceBetween: 30,
            centeredSlides: true,
            coverflowEffect: {
              rotate: 20,
              stretch: 0,
              depth: 150,
              modifier: 1,
              slideShadows: true,
              scale: 0.85
            }
          }
        }}
      >
        {events.map((event, idx) => (
          <SwiperSlide key={idx} className={styles["landing-card"]}>
            <h3 className={styles["landing-title"]}>{event.title}</h3>
            <p className={styles["landing-desc"]}>{event.desc}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
