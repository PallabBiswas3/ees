"use client";
import React from "react";
import Link from "next/link";
import styles from "../styles/material-card.module.css";

const MaterialCard = ({ title, image, link }) => {
  return (
    <Link href={link} target="_blank" rel="noopener noreferrer" className={styles.card}>
      <div className={styles.image}>
        <img src={image} alt={title} />
      </div>
      <div className={styles.title}>
        <p>{title}</p>
      </div>
    </Link>
  );
};

export default MaterialCard;
