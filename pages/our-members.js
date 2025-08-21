import React, { useEffect, useState } from "react";
import MemberCards from "../components/member-cards.js";
import Navbar from "../components/layout/Navbar";
import style from "../styles/members.module.css";
import { fetchMembersData, categorizeMembers } from "../utils/fetch-members-data.js";
import Head from "next/head.js";

export default function Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const loadMembers = async () => {
      const fetchedMembers = await fetchMembersData();
      setMembers(fetchedMembers);
      setLoading(false);
    };
    loadMembers();
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredMembers = normalizedQuery
    ? members.filter((m) => {
        const name = m.name?.toLowerCase() || "";
        const teamStr = Array.isArray(m.team) ? m.team.join(" ").toLowerCase() : (m.team || "").toLowerCase();
        const position = (m.position || "").toLowerCase();
        return (
          name.includes(normalizedQuery) ||
          teamStr.includes(normalizedQuery) ||
          position.includes(normalizedQuery)
        );
      })
    : members;

  const categorizedMembers = categorizeMembers(filteredMembers);

  return (
    <>
      <Head>
        <title>Members</title>
      </Head>
      {/* Navbar is now outside the main content container */}
      <Navbar />
      <div className={style.memberpage}>
        <header className={style.pageHeader}>
          <h1 className={style.pageTitle}>Our Members</h1>
          <p className={style.pageSubtitle}>Meet the team driving innovation and community at EES, IIT Kharagpur.</p>
          <div className={style.toolbar}>
            <input
              type="search"
              placeholder="Search by name, team, or position..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search members"
              className={style.searchInput}
            />
          </div>
        </header>
        {loading ? (
          <p className={style.loadingtext}>Loading Members...</p>
        ) : (
          Object.entries(categorizedMembers).map(([category, members]) => (
            <div className={style.heads} key={category}>
              <h1>{category}</h1>
              <div className={style.memberlist}>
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
    </>
  );
}
