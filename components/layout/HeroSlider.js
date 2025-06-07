'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from '../../styles/HeroSlider.module.css';

const images = [
  '/images/slide1.jpg',
  '/images/slide2.jpg',
  '/images/slide3.jpg',
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [paused]);

  return (
    <div
      className={styles.sliderWrapper}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <div
          key={i}
          className={`${styles.slide} ${i === index ? styles.active : ''}`}
        >
          <Image src={img} alt={`Slide ${i}`} layout="fill" objectFit="cover" />
        </div>
      ))}

      <div className={styles.centeredText}>
        <h3 className={styles.heading}>Innovate Inspire Illuminate</h3>
        <h4 className={styles.subheading}>Discover the heartbeat of electrical engineering at IIT Kharagpur</h4>
      </div>

      <div className={styles.dots}>
        {images.map((_, i) => (
          <span
            key={i}
            className={i === index ? styles.activeDot : styles.dot}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
