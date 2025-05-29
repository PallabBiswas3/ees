import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "../styles/landing.module.css";

const images = [
  "/images/slide1.jpg",
  "/images/slide2.jpg",
  "/images/slide3.jpg",
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [paused, index]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.navbar}>
          <div className={styles.logo}>Electrical Engineering Society</div>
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
          <h1>Empowering Innovation in EE</h1>
          <p>Welcome to the Electrical Engineering Society, IIT Kharagpur</p>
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

      <div className={styles.announcementBar}>
        Latest: Annual Tech Symposium coming up on 15th June! <a href="/events">Know more →</a>
      </div>

      <div className={styles.cardContainer}>
        <div className={styles.card}>
          Our members are working on exciting interdisciplinary projects, blending power systems, AI, and signal processing.
        </div>
        <div className={styles.card}>
          Stay tuned for the latest student-led initiatives and innovation challenges we host throughout the year.
        </div>
        <div className={styles.card}>
          Interested in joining or collaborating? Reach out through our contact form or visit the Members page.
        </div>
      </div>

      <footer className={styles.footer}>
        <div>Contact us: eesociety@iitkgp.ac.in</div>
        <div>
          Follow us:
          <a href="#">Instagram</a> | <a href="#">LinkedIn</a> | <a href="#">Facebook</a>
        </div>
        <div>&copy; 2025 Electrical Engineering Society, IIT Kharagpur</div>
      </footer>
    </div>
  );
}
