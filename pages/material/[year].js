import Head from "next/head";
import Image from "next/image";
import styles from "../../styles/Year.module.css";
import Navbar from "../../components/layout/Navbar";

export async function getServerSideProps(context) {
  const { year } = context.params;

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/materials?year=${year}`);
  const materials = await res.json();

  const studyMaterials = materials.filter((item) => item.category !== "App");
  const apps = materials.filter((item) => item.category === "App");

  return {
    props: {
      year,
      studyMaterials,
      apps,
    },
  };
}

export default function YearMaterial({ year, studyMaterials, apps }) {
  return (
    <div className={styles.container}>
      <Navbar />
      <Head>
        <title>{year.toUpperCase()} Year Study Material</title>
      </Head>

      <h1 className={styles.heading}>{year.toUpperCase()} YEAR STUDY MATERIAL</h1>

      <div className={styles.cardGrid}>
        {studyMaterials.map((item, idx) => (
          <a key={idx} className={styles.card} href={item.link} target="_blank" rel="noreferrer">
            <Image
              src={`/images/${item.image}`}
              alt={item.category}
              width={80}
              height={80}
            />
            <h2>{item.category}</h2>
            <p>{item.description}</p>
          </a>
        ))}
      </div>

      <h2 className={styles.subheading}>Useful Apps and Websites</h2>
      <div className={styles.cardGrid}>
        {apps.map((app, idx) => (
          <a key={idx} className={styles.card} href={app.link} target="_blank" rel="noreferrer">
            <Image
              src={`/images/${app.image}`}
              alt={app.category}
              width={60}
              height={60}
            />
            <h3>{app.title}</h3>
            <p>{app.description}</p>
          </a>
        ))}
      </div>
      <h2 className={styles.subheading}>{year.toUpperCase()} Year Subject's Expert Opinion</h2>
      <div className={styles.cardGrid}>
        {apps.map((app, idx) => (
          <a key={idx} className={styles.card} href={app.link} target="_blank" rel="noreferrer">
            <Image
              src={`/images/${app.image}`}
              alt={app.category}
              width={60}
              height={60}
            />
            <h3>{app.title}</h3>
            <p>{app.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
