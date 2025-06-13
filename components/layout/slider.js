'use client';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from '../../styles/Slider.module.css';

const events = [
  {
    title: "Tech Talk Series",
    desc: "Dive into the forefront of innovation as pioneers from top tech firms and research institutions deliver sessions on deep learning applications in automation, advances in humanoid robotics, smart grid optimization, and future energy storage systems. Ideal for students aiming to stay ahead of the curve and network with professionals."
  },
  {
    title: "Annual Symposium",
    desc: "Celebrate student innovation through project demos ranging from IoT-enabled devices to renewable energy models. Attendees will also benefit from technical lectures, research showcases, and panel discussions on future challenges and opportunities in electrical and electronics engineering."
  },
  {
    title: "Hackathon 2.0",
    desc: "Form teams, brainstorm solutions, and rapidly prototype ideas using microcontrollers, sensors, and AI tools. From building assistive devices to energy-efficient systems, this adrenaline-pumping event promotes creativity, coding, circuit design, and teamwork under time pressure."
  },
  {
    title: "Industrial Visit",
    desc: "Go beyond textbooks and witness large-scale manufacturing, automation processes, control systems, and industrial safety protocols in action. These visits offer a practical understanding of electrical infrastructure, power generation, and engineering workflows in corporate environments."
  },
  {
    title: "AI+EE Workshop",
    desc: "Learn how machine learning is revolutionizing signal processing, fault detection, and energy consumption modeling. This workshop includes practical labs using Python, MATLAB, and embedded platforms to apply ML techniques in real-world electrical systems."
  },
  {
    title: "Freshers’ Orientation",
    desc: "Get acquainted with departmental resources, ongoing research, senior mentorship, and lab facilities. Interactive sessions will help new students understand the academic journey ahead, including elective choices, project ideas, career paths, and opportunities for innovation within EE."
  }
];

const Slider = () => {
  return (
    <div className={styles.sliderContainer}>
      <Swiper
  modules={[Navigation, Pagination, Autoplay]}
  loop={true}
  navigation
  pagination={{ clickable: true }}
  autoplay={{ delay: 2500 }}
  breakpoints={{
    0: {
      slidesPerView: 1,
      spaceBetween: 16,
    },
    550: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  }}
>

        {events.map((event, index) => (
          <SwiperSlide key={index} className={styles.card}>
            <h3 className={styles.title}>{event.title}</h3>
            <p className={styles.desc}>{event.desc}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;
