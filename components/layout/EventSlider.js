import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "../../styles/Slider.module.css";

const events = [
  {
    title: "Tech Talk Series",
    desc: "Dive into innovation with sessions on deep learning, robotics, smart grids, and more.",
  },
  {
    title: "Annual Symposium",
    desc: "Celebrate student innovation with demos, tech talks, and future-focused discussions.",
  },
  {
    title: "Hackathon 2.0",
    desc: "Prototype creative solutions using microcontrollers, sensors, and AI under pressure.",
  },
  {
    title: "Industrial Visit",
    desc: "Explore real-world electrical systems and automation processes in corporate setups.",
  },
  {
    title: "AI+EE Workshop",
    desc: "Apply ML to electrical systems using Python, MATLAB, and embedded platforms.",
  },
  {
    title: "Freshers’ Orientation",
    desc: "Intro for new students: research, electives, career paths, and mentoring programs.",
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
