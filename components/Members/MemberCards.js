import React from "react";
import { FaSquareXTwitter, FaInstagramSquare, FaLinkedin } from "react-icons/fa6";
import "../../styles/Members/MemberCards.css";

function MemberCards({ member }) {
  const placeholderImage = "https://via.placeholder.com/150?text=No+Image";

  return (
    <div className="memberCard">
      <img src={member.image || placeholderImage} className="memberCardImg" alt={member.name || "Unknown"} />
      <div className="memberCardContent">
        <p className="memberCardName">{member.role}</p>
        <p className="memberCardPosition">{member.name}</p>
        <div className="socialIcons">
          {member.twitter?.trim() && (
            <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="icon">
              <FaSquareXTwitter />
            </a>
          )}
          {member.instagram?.trim() && (
            <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="icon">
              <FaInstagramSquare />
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
