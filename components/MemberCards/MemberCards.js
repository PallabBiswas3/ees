import React from "react";
import { FaSquareXTwitter, FaInstagram, FaLinkedin, FaLaptopCode } from "react-icons/fa6";
import { MdManageAccounts, MdDesignServices } from "react-icons/md";

import "../../styles/Members/MemberCards.css";

function MemberCards({ member }) {
  const placeholderImage = "https://via.placeholder.com/150?text=No+Image";

  return (
    <div className="memberCard">
      <div className="memberImageWrapper">
        <img 
          src={member.image || placeholderImage} 
          className="memberCardImg" 
          alt={member.name || "Unknown"} 
        />
      </div>
      <div className="memberCardContent">
        <p className="memberCardName">{member.name}</p>
        <p className="memberCardPosition">{member.role}</p>

        {/* Team Badges (Explicit If-Else for Team Names) */}
        {member.team?.length > 0 && (
          <div className="teamNames">
            {member.team.map((teamName, index) => {
              if (teamName.toLowerCase() === "web") {
                return (
                  <span key={index} className="teamBadge">
                    <FaLaptopCode />
                  </span>
                );
              } else if (teamName.toLowerCase() === "design") {
                return (
                  <span key={index} className="teamBadge">
                    <MdDesignServices />
                  </span>
                );
              } else if (teamName.toLowerCase() === "core") {
                return (
                  <span key={index} className="teamBadge">
                    <MdManageAccounts />
                  </span>
                );
              } else {
                return (
                  <span key={index} className="teamBadge">
                    {teamName} {/* Show text if no icon is found */}
                  </span>
                );
              }
            })}
          </div>
        )}

        {/* Social Icons */}
        <div className="socialIcons">
          {member.twitter?.trim() && (
            <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="icon">
              <FaSquareXTwitter />
            </a>
          )}
          {member.instagram?.trim() && (
            <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="icon">
              <FaInstagram />
            </a>
          )}
          {member.linkedin?.trim() && (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="icon">
              <FaLinkedin />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default MemberCards;
