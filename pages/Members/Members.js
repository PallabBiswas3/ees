import React, { useEffect, useState } from "react";
import MemberCards from "./MemberCards";
import "./Members.css";

function Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await fetch("/api/members");
        const data = await response.json();
        setMembers(Array.isArray(data) ? data : []); // Ensure it's always an array
      } catch (error) {
        console.error("Error fetching members:", error);
        setMembers([]); // Prevent undefined issues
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

  console.log("Fetched Members:", members); // Debugging step

  members.forEach((member) => {
    if (categorizedMembers[member.role]) {
      categorizedMembers[member.role].push(member);
    } else {
      categorizedMembers["Member"].push(member); // Fixed key from "Members" to "Member"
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
