import Navbar from "../components/layout/Navbar";
import EventSlider from "../components/layout/EventSlider";
import styles from "../styles/landing.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div
          className={styles.heroImage}
          style={{
            background: "linear-gradient(135deg, rgba(30,58,138,0.6), rgba(74,0,224,0.5))",
            backgroundImage: `linear-gradient(135deg, rgba(30,58,138,0.6), rgba(74,0,224,0.5)), url(/next.svg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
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

      {/* Footer is rendered globally via _app.js */}
    </div>
  );
}
