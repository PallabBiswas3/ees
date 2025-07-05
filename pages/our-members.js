import React, { useEffect, useState } from "react";
import MemberCards from "../components/member-cards.js";
import Navbar from "../components/layout/Navbar";
import style from "../styles/members.module.css";
import { fetchMembersData, categorizeMembers } from "../utils/fetch-members-data.js";
import Head from "next/head.js";

export default function Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMembers = async () => {
      const fetchedMembers = await fetchMembersData();
      setMembers(fetchedMembers);
      setLoading(false);
    };
    loadMembers();
  }, []);

  const categorizedMembers = categorizeMembers(members);

  return (
    <>
      <Head>
        <title>Members</title>
      </Head>
      {/* Navbar is now outside the main content container */}
      <Navbar />
      <div className={style.memberpage}>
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
