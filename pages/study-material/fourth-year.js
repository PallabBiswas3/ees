import Head from "next/head";
import Image from "next/image";
import styles from "../../styles/ThirdYear.module.css";

export async function getServerSideProps() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/materials?year=fourth`);
    const materials = await res.json();

    // Filter based on available data
    const studyMaterials = materials.filter((item) => item.category !== "App");
    const apps = materials.filter((item) => item.category === "App");

    return {
      props: {
        studyMaterials,
        apps,
      },
    };
  } catch (error) {
    console.error("Error fetching third-year materials:", error);
    return {
      props: {
        studyMaterials: [],
        apps: [],
      },
    };
  }
}

export default function FourthYear({ studyMaterials, apps }) {
  return (
    <div className={styles.container}>
      <Head>
        <title>Fourth-Year</title>
      </Head>

      <h1 className={styles.heading}>FOURTH YEAR STUDY MATERIAL</h1>

      <div className={styles.cardGrid}>
        {studyMaterials.map((item) => (
          <a
            key={item._id}
            className={styles.card}
            href={item.link}
            target="_blank"
            rel="noreferrer"
          >
            {item.image && (
              <Image
                src={`/images/${item.image}`}
                alt={item.category}
                width={80}
                height={80}
              />
            )}
            <h2>{item.category}</h2>
            <p>{item.description}</p>
          </a>
        ))}
      </div>

      <h2 className={styles.subheading}>Useful Apps and Websites</h2>
      <div className={styles.cardGrid}>
        {apps.map((app) => (
          <a
            key={app._id}
            className={styles.card}
            href={app.link}
            target="_blank"
            rel="noreferrer"
          >
            {app.image && (
              <Image
                src={`/images/${app.image}`}
                alt={app.title || app.category}
                width={60}
                height={60}
              />
            )}
            <h3>{app.title || app.category}</h3>
            <p>{app.description || "Click to explore this app."}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
