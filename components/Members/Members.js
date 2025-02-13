// components/Members/Members.js
import React, { useEffect, useState } from "react";
import MemberCards from "./MemberCards"; // Adjusted import path
import "../../styles/Members/Members.css"; // Adjusted import path

function Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const response = await fetch("/api/members");
        if (!response.ok) throw new Error("Failed to fetch members");
        const data = await response.json();
        setMembers(data);
      } catch (err) {
        console.error("Error fetching members:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  const categorizedMembers = {
    Professors: [],
    "General Secretaries": [],
    Heads: [],
    Members: [],
  };

  members.forEach((member) => {
    categorizedMembers[member.role] = categorizedMembers[member.role] || [];
    categorizedMembers[member.role].push(member);
  });

  return (
    <div className="member-page">
      {loading ? (
        <p className="loading-text">Loading Members...</p>
      ) : error ? (
        <p className="error-text">Error: {error}</p>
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
