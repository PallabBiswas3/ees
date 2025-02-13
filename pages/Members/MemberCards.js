
import React from "react";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import "../../styles/Members/MemberCards.css"; // Importing the CSS file

function MemberCards({ member }) {
  return (
    <div className="memberCard">
      <img
        src={member.image || "https://via.placeholder.com/150"}
        className="memberCardImg"
        alt={member.name}
      />
      <div className="memberCardContent">
        <p className="memberCardName">{member.role}</p>
        <p className="memberCardPosition">{member.name}</p>
        <div className="socialIcons">
          {member.twitter && (
            <a
              href={member.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
            >
              <FaSquareXTwitter />
            </a>
          )}
          {member.instagram && (
            <a
              href={member.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
            >
              <FaInstagramSquare />
            </a>
          )}
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
            >
              <FaLinkedin />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default MemberCards;
