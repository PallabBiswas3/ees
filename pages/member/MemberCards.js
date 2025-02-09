import React from "react";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import Link from "next/link";

function MemberCards() {
  return (
    <div className="member-card">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/e/ef/Virat_Kohli_during_the_India_vs_Aus_4th_Test_match_at_Narendra_Modi_Stadium_on_09_March_2023.jpg"
        className="member-card-img"
        alt="Virat Kohli"
      />
      <div
        style={{
          marginTop: "10px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "5px",
          width: "100%",
        }}
      >
        <p className="member-card-name" style={{ fontSize: "20px", fontWeight: "bold" }}>
          Middle Order Batsman
        </p>
        <p className="member-card-position" style={{ fontSize: "22px", fontWeight: "bold" }}>
          Virat Kohli
        </p>
        <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
          {/* External links should use <a> instead of <Link> */}
          <a href="https://x.com/imVkohli" target="_blank" rel="noopener noreferrer" style={{ fontSize: "1.8rem" }}>
            <FaSquareXTwitter />
          </a>
          <a href="https://www.instagram.com/virat.kohli/" target="_blank" rel="noopener noreferrer" style={{ fontSize: "1.8rem" }}>
            <FaInstagramSquare />
          </a>
          <a href="https://www.linkedin.com/in/viratkohli/" target="_blank" rel="noopener noreferrer" style={{ fontSize: "1.8rem" }}>
            <FaLinkedin />
          </a>
        </div>
      </div>
    </div>
  );
}

export default MemberCards;
