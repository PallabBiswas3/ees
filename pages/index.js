import { useEffect, useState } from "react";
import Image from "next/image";
import Slider from "../components/layout/slider";
import styles from "../styles/landing.module.css";
import Navbar from "../components/layout/Navbar";

const images = [
  "/images/slide1.jpg",
  "/images/slide2.jpg",
  "/images/slide3.jpg",
];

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

export default function Home() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Auto-play for HeroSlider images
  // useEffect(() => {
  //   if (paused) return;
  //   const interval = setInterval(() => {
  //     setIndex((prev) => (prev + 1) % images.length);
  //   }, 4000);
  //   return () => clearInterval(interval);
  // }, [paused]);

  return (
    <div className={styles.container}>
      {/* ------------------ HEADER ------------------ */}
      <Navbar />
      {/* ------------------ SLIDER ------------------ */}
      <div className={styles.heroImage}>
        <Image
          src="/images/slide1.jpg" // your desired image path
          alt="Hero Banner"
          layout="fill"
          objectFit="cover"
          quality={90}
          priority
        />
        <div className={styles.centeredText}>
          <h3 className={styles.heading}>Innovate Inspire Illuminate</h3>
          <h4 className={styles.subheading}>
            Discover the heartbeat of electrical engineering at IIT Kharagpur
          </h4>
        </div>
      </div>


      {/* ------------------ ABOUT US ------------------ */}
      <section className={styles.aboutSection}>
        <h2>About Us</h2>
        <p>
          The Electrical Engineering Society (EES) at IIT Kharagpur is a vibrant
          student community promoting practical learning and innovation in core
          EE areas like power systems, electronics, and automation. We bridge
          theory and practice through workshops, talks, visits, and peer
          learning.
        </p>
      </section>

      {/* ------------------ EVENTS ------------------ */}
      <section className={styles.eventsSection}>
        <h2>Our Events</h2>
        <Slider />
      </section>

      {/* ------------------ ANNOUNCEMENT BAR ------------------ */}
      {/* <div className={styles.announcementBar}>
        Upcoming: Inter-Department Tech Quiz & Networking Night on 21st June!{" "}
        <a href="/events">Know more →</a>
      </div> */}

      {/* ------------------ INFO CARDS ------------------ */}
      <div className={styles.cardContainer}>
        <div className={styles.card}>
          🚀 We’re launching the EE Innovation Lab this semester. Open to all
          students interested in real-time R&D.
        </div>
        <div className={styles.card}>
          🧠 New Machine Learning with Signal Processing sessions every Thursday
          evening in Lab 112.
        </div>
        <div className={styles.card}>
          🤝 Looking to mentor juniors? Join the Peer Mentorship Program by
          filling out the Google Form on the Members page.
        </div>
      </div>

      {/* ------------------ FOOTER ------------------ */}
      <footer className={styles.footer}>
        <div>
          Contact:{" "}
          <a href="mailto:eesociety@iitkgp.ac.in">eesociety@iitkgp.ac.in</a>
        </div>
        <div>
          Follow us:
          <a href="https://www.instagram.com/ees.iitkgp/">Instagram</a> |{" "}
          <a href="https://www.linkedin.com/company/eesiitkgp/">LinkedIn</a> |{" "}
          <a href="https://www.facebook.com/eesociety.iitkgp">Facebook</a>
        </div>
        <div>&copy; 2025 EES, IIT Kharagpur. All rights reserved.</div>
      </footer>
    </div>
  );
}
