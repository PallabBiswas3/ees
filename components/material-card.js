"use client";
import React from "react";
import Link from "next/link";
import styles from "../styles/material-card.module.css";
import { FiExternalLink } from "react-icons/fi";

const MaterialCard = ({ title, image, link, category }) => {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      aria-label={`${title} (opens in a new tab)`}
    >
      <div className={styles.imageWrapper}>
        <img src={image} alt="" role="presentation" />
        {category && <span className={styles.chip}>{category}</span>}
      </div>
      <div className={styles.title}>{title}</div>
      <div className={styles.cardFooter}>
        <span>Open resource</span>
        <FiExternalLink aria-hidden="true" />
      </div>
    </Link>
  );
};

export default MaterialCard;
