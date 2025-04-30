import Head from "next/head";
import Image from "next/image";
import styles from "../../styles/ThirdYear.module.css";

export default function ThirdYear() {
  const studyMaterials = [
    {
      title: "Previous Year Questions",
      description: "Access PYQs for all subjects from past exams.",
      image: "/images/pyq.png",
    },
    {
      title: "Recommended Books",
      description: "Standard textbooks and references to build concepts.",
      image: "/images/books.png",
    },
    {
      title: "Notes",
      description: "Concise, well-organized notes for quick revision.",
      image: "/images/notes.png",
    },
  ];

  const apps = [
    { title: "Notion", image: "/images/notion.png" },
    { title: "OneNote", image: "/images/onenote.png" },
    { title: "Coursera", image: "/images/coursera.png" },
  ];

  return (
    <div className={styles.container}>
      <Head>
        <title>Second-Year</title>
      </Head>

      <h1 className={styles.heading}>THIRD YEAR STUDY MATERIAL</h1>

      <div className={styles.cardGrid}>
        {studyMaterials.map((item, idx) => (
          <div key={idx} className={styles.card}>
            <Image src={item.image} alt={item.title} width={80} height={80} />
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <h2 className={styles.subheading}>Useful Apps and Websites</h2>
      <div className={styles.cardGrid}>
        {apps.map((app, idx) => (
          <div key={idx} className={styles.card}>
            <Image src={app.image} alt={app.title} width={60} height={60} />
            <h3>{app.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
