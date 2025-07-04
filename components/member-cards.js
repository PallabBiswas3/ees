import React from "react";
import { FaSquareXTwitter, FaInstagram, FaLinkedin, FaLaptopCode } from "react-icons/fa6";
import { MdManageAccounts, MdDesignServices } from "react-icons/md";
import styles from "../styles/member-cards.module.css";

const teamColors = {
  web: "#4a00e0",
  design: "#8e2de2",
  core: "#007bff",
};

export default function MemberCards({ member }) {
  // Pick color based on primary team
  const primaryTeam = member.team?.[0]?.toLowerCase() || "core";
  const accentColor = teamColors[primaryTeam] || "#4a00e0";

  return (
    <div className={styles.memberCard} style={{ borderTop: `6px solid ${accentColor}` }}>
      <div className={styles.memberCardContent}>
        <div className={styles.badgeRow}>
          {member.team?.map((teamName, index) => {
            const lowerCaseTeam = teamName.toLowerCase();
            if (lowerCaseTeam === "web") {
              return (
                <span key={index} className={styles.teamBadge} title="Web Team">
                  <FaLaptopCode /> Web
                </span>
              );
            } else if (lowerCaseTeam === "design") {
              return (
                <span key={index} className={styles.teamBadge} title="Design Team">
                  <MdDesignServices /> Design
                </span>
              );
            } else if (lowerCaseTeam === "core") {
              return (
                <span key={index} className={styles.teamBadge} title="Core Team">
                  <MdManageAccounts /> Core
                </span>
              );
            } else {
              return (
                <span key={index} className={styles.teamBadge} title={teamName}>
                  {teamName}
                </span>
              );
            }
          })}
        </div>
        <p className={styles.memberCardName}>{member.name}</p>
        {member.position && (
          <p className={styles.memberCardPosition}>{member.position}</p>
        )}
        {member.bio && (
          <p className={styles.memberCardBio}>{member.bio}</p>
        )}

        <div className={styles.socialIcons}>
          {member.twitter?.trim() && (
            <a href={member.twitter} target="_blank" rel="noopener noreferrer" className={styles.icon}>
              <FaSquareXTwitter />
            </a>
          )}
          {member.instagram?.trim() && (
            <a href={member.instagram} target="_blank" rel="noopener noreferrer" className={styles.icon}>
              <FaInstagram />
            </a>
          )}
          {member.linkedin?.trim() && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className={styles.icon}>
              <FaLinkedin />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
