import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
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
        modules={[Navigation, Pagination, Autoplay]}
        loop
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 16 },
          768: { slidesPerView: 2, spaceBetween: 24 },
          1024: { slidesPerView: 3, spaceBetween: 32 },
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
