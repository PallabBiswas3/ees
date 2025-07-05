import Image from "next/image";
import Navbar from "../components/layout/Navbar";
import EventSlider from "../components/layout/EventSlider";
import styles from "../styles/landing.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroImage}>
          <Image
            src="/images/slide1.jpg"
            alt="Hero Banner"
            layout="fill"
            objectFit="cover"
            quality={90}
            priority
          />
          <div className={styles.heroOverlay}>
            <h1 className={styles.heroTitle}>Innovate Inspire Illuminate</h1>
            <p className={styles.heroSubtitle}>
              Discover the heartbeat of electrical engineering at IIT Kharagpur
            </p>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className={styles.aboutSection}>
        <h2>About Us</h2>
        <p>
          The Electrical Engineering Society (EES) at IIT Kharagpur is a vibrant student community promoting practical learning and innovation in core EE areas like power systems, electronics, and automation. We bridge theory and practice through workshops, talks, visits, and peer learning.
        </p>
      </section>

      {/* Events */}
      <section className={styles.eventsSection}>
        <h2>Our Events</h2>
        <EventSlider />
      </section>

      {/* Info Cards */}
      <section className={styles.infoCardsSection}>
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
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div>
          Contact: <a href="mailto:eesociety@iitkgp.ac.in">eesociety@iitkgp.ac.in</a>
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
