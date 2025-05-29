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
        Electrical Engineering Society, IIT Kharagpur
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
      </div>

      <div className={styles.cardContainer}>
        <a href="/study-material" className={styles.card}>Study Material</a>
        <a href="/members" className={styles.card}>Members</a>
        <a href="/events" className={styles.card}>Events</a>
      </div>
    </div>
  );
}
