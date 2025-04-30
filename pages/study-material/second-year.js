import Head from "next/head";
import Image from "next/image";
import styles from "../../styles/ThirdYear.module.css";

export async function getServerSideProps() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/materials?year=second`);
  const materials = await res.json();

  // Separate study material and apps
  const studyMaterials = materials.filter((item) => item.categoryType === "study");
  const apps = materials.filter((item) => item.categoryType === "app");

  return {
    props: {
      studyMaterials,
      apps,
    },
  };
}

export default function SecondYear({ studyMaterials, apps }) {
  return (
    <div className={styles.container}>
      <Head>
        <title>Second-Year</title>
      </Head>

      <h1 className={styles.heading}>SECOND YEAR STUDY MATERIAL</h1>

      <div className={styles.cardGrid}>
        {studyMaterials.map((item, idx) => (
          <a
            key={idx}
            className={styles.card}
            href={item.link}
            target="_blank"
            rel="noreferrer"
          >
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
          <a
            key={idx}
            className={styles.card}
            href={app.link}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={`/images/${app.image}`}
              alt={app.category}
              width={60}
              height={60}
            />
            <h3>{app.category}</h3>
            <p>{app.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
