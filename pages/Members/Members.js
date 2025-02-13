import React, { useEffect, useState } from "react";
import MemberCards from "../../components/MemberCards/MemberCards.js";
import "../../styles/Members/Members.css";

function Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await fetch("/api/members");
        const data = await response.json();
        setMembers(Array.isArray(data) ? data : []); 
      } catch (error) {
        console.error("Error fetching members:", error);
        setMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  const categorizedMembers = {
    Professor: [],
    "General Secretary": [],
    Head: [],
    Member: [],
  };

  console.log("Fetched Members:", members); 

  members.forEach((member) => {
    if (categorizedMembers[member.role]) {
      categorizedMembers[member.role].push(member);
    } else {
      categorizedMembers["Member"].push(member); 
    }
  });

  return (
    <div className="member-page">
      {loading ? (
        <p className="loading-text">Loading Members...</p>
      ) : (
        Object.entries(categorizedMembers).map(([category, members]) => (
          <div className="heads" key={category}>
            <h1>{category}</h1>
            <div className="member-list">
              {members.length > 0 ? (
                members.map((member) => <MemberCards key={member._id} member={member} />)
              ) : (
                <p>No {category.toLowerCase()} available.</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Members;
