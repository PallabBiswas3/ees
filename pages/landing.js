import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "../styles/landing.module.css";

const images = [
  "/images/slide1.jpg",
  "/images/slide2.jpg",
  "/images/slide3.jpg",
];

const events = [
  {title: "Tech Talk Series",desc: "Dive into the forefront of innovation as pioneers from top tech firms and research institutions deliver sessions on deep learning applications in automation, advances in humanoid robotics, smart grid optimization, and future energy storage systems. Ideal for students aiming to stay ahead of the curve and network with professionals."},
  {title: "Annual Symposium",desc: "Celebrate student innovation through project demos ranging from IoT-enabled devices to renewable energy models. Attendees will also benefit from technical lectures, research showcases, and panel discussions on future challenges and opportunities in electrical and electronics engineering." },
  {title: "Hackathon 2.0",desc: "Form teams, brainstorm solutions, and rapidly prototype ideas using microcontrollers, sensors, and AI tools. From building assistive devices to energy-efficient systems, this adrenaline-pumping event promotes creativity, coding, circuit design, and teamwork under time pressure."},
  {title: "Industrial Visit",desc: "Go beyond textbooks and witness large-scale manufacturing, automation processes, control systems, and industrial safety protocols in action. These visits offer a practical understanding of electrical infrastructure, power generation, and engineering workflows in corporate environments."},
  {title: "AI+EE Workshop",desc: "Learn how machine learning is revolutionizing signal processing, fault detection, and energy consumption modeling. This workshop includes practical labs using Python, MATLAB, and embedded platforms to apply ML techniques in real-world electrical systems."},
  {title: "Freshers’ Orientation",desc: "Get acquainted with departmental resources, ongoing research, senior mentorship, and lab facilities. Interactive sessions will help new students understand the academic journey ahead, including elective choices, project ideas, career paths, and opportunities for innovation within EE."}
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [eventIndex, setEventIndex] = useState(0);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [paused, index]);

  useEffect(() => {
    const eventInterval = setInterval(() => {
      setEventIndex((prev) => (prev + 1) % (events.length - 1));
    }, 3000);
    return () => clearInterval(eventInterval);
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.navbar}>
          <div className={styles.logo}>⚡ EES IIT Kharagpur</div>
          <nav className={styles.navLinks}>
            <a href="/">Home</a>
            <a href="/study-material">Study Material</a>
            <a href="/members">Members</a>
            <a href="/events">Events</a>
          </nav>
        </div>
      </header>

      <div
        className={styles.sliderWrapper}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className={`${styles.slide} ${i === index ? styles.active : ""}`}
          >
            <Image src={img} alt={`Slide ${i}`} layout="fill" objectFit="cover" />
          </div>
        ))}
        <div className={styles.heroOverlay}>
          <h1>Innovate. Inspire. Illuminate.</h1>
          <p>Discover the heartbeat of electrical engineering at IIT Kharagpur</p>
        </div>
        <div className={styles.dots}>
          {images.map((_, i) => (
            <span
              key={i}
              className={i === index ? styles.activeDot : styles.dot}
              onClick={() => setIndex(i)}
            ></span>
          ))}
        </div>
      </div>

      <section className={styles.aboutSection}>
        <h2>About Us</h2>
        <p>
        The Electrical Engineering Society (EES) at IIT Kharagpur is a vibrant student community that promotes practical learning 
        and innovation in core areas like power systems, electronics, automation, and AI. We organize workshops, talks, industrial 
        visits, and hands-on projects that connect theoretical knowledge with real-world engineering. EES also fosters peer learning, 
        research exploration, and collaboration across batches to build a strong, future-ready technical foundation.
        </p>
      </section>

      <section className={styles.eventsSection}>
        <h2>Our Events</h2>
        <div className={styles.carouselWrapper}>
          <div
            className={styles.carousel}
            style={{ transform: `translateX(-${eventIndex * 50}%)` }}
          >
            {events.map((event, i) => (
              <div className={styles.eventCard} key={i}>
                <h3>{event.title}</h3>
                <p>{event.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.announcementBar}>
        Upcoming: Inter-Department Tech Quiz & Networking Night on 21st June! <a href="/events">Know more →</a>
      </div>

      <div className={styles.cardContainer}>
        <div className={styles.card}>
          🚀 We’re launching the EE Innovation Lab this semester. Open to all students interested in real-time R&D.
        </div>
        <div className={styles.card}>
          🧠 New Machine Learning with Signal Processing sessions every Thursday evening in Lab 112.
        </div>
        <div className={styles.card}>
          🤝 Looking to mentor juniors? Join the Peer Mentorship Program by filling out the Google Form on the Members page.
        </div>
      </div>

      <footer className={styles.footer}>
        <div>Contact: <a href="mailto:eesociety@iitkgp.ac.in">eesociety@iitkgp.ac.in</a></div>
        <div>
          Follow us:
          <a href="https://www.instagram.com/ees.iitkgp/">Instagram</a> |
          <a href="https://www.linkedin.com/company/eesiitkgp/">LinkedIn</a> |
          <a href="https://www.facebook.com/eesociety.iitkgp">Facebook</a>
        </div>
        <div>&copy; 2025 EESoc, IIT Kharagpur. All rights reserved.</div>
      </footer>
    </div>
  );
}
