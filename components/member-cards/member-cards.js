import React from "react";
import { FaSquareXTwitter, FaInstagram, FaLinkedin, FaLaptopCode } from "react-icons/fa6";
import { MdManageAccounts, MdDesignServices } from "react-icons/md";

import styles from "../../styles/Members/member-cards.module.css";

function MemberCards({ member }) {
  const placeholderImage = "https://via.placeholder.com/150?text=No+Image";

  return (
    <div className={styles.memberCard}>
      <div className={styles.memberImageWrapper}>
        <img 
          src={member.image || placeholderImage} 
          className={styles.memberCardImg} 
          alt={member.name || "Unknown"} 
        />
      </div>
      <div className={styles.memberCardContent}>
        <p className={styles.memberCardName}>{member.name}</p>
        <p className={styles.memberCardPosition}>{member.role}</p>

        {/* Team Badges */}
        {member.team?.length > 0 && (
          <div className={styles.teamNames}>
            {member.team.map((teamName, index) => {
              const lowerCaseTeam = teamName.toLowerCase();
              if (lowerCaseTeam === "web") {
                return (
                  <span key={index} className={styles.teamBadge} title="Web Team">
                    <FaLaptopCode />
                  </span>
                );
              } else if (lowerCaseTeam === "design") {
                return (
                  <span key={index} className={styles.teamBadge} title="Design Team">
                    <MdDesignServices />
                  </span>
                );
              } else if (lowerCaseTeam === "core") {
                return (
                  <span key={index} className={styles.teamBadge} title="Core Team">
                    <MdManageAccounts />
                  </span>
                );
              } else {
                return (
                  <span key={index} className={styles.teamBadge} title={teamName}>
                    {teamName} {/* Show text if no icon is found */}
                  </span>
                );
              }
            })}
          </div>
        )}

        {/* Social Icons */}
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

export default MemberCards;
