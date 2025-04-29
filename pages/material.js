"use client";
import React from "react";
import Head from "next/head"; 
import styles from "../styles/material.module.css";

export default function Material() {
    return (
        <div className={styles.material}>
            <Head><title>Study Material</title></Head>
            <h1>Material</h1>
        </div>
    );
}