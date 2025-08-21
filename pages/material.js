"use client";
import React from "react";
import Head from "next/head";
import MaterialCard from "../components/material-card";
import Navbar from "../components/layout/Navbar";
import styles from "../styles/material.module.css";
import materials from "../utils/material.json";

export default function Material() {
  return (
    <div className={styles.material}>
      <Head>
        <title>Study Material</title>
      </Head>
      <Navbar />
      <main className={styles.content} role="main">
        <h1 className={styles.material_heading}>Study Resources by Year</h1>
        <p className={styles.material_subheading}>
          Curated apps, books, and websites to help you excel in Electrical Engineering.
        </p>
        <div className={styles.cards_grid} aria-label="Study material list">
          {materials.map((item, index) => (
            <MaterialCard key={index} {...item} />
          ))}
        </div>
      </main>
    </div>
  );
}
