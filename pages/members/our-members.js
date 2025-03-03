import React, { useEffect, useState } from "react";
import MemberCards from "../../components/member-cards/member-cards.js";
import style from "../../styles/Members/members.module.css";
import { fetchMembersData, categorizeMembers } from "../../components/utils/fetch-members-data"; // Import utilities

export default function Members (){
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

  const categorizedMembers = categorizeMembers(members); // Use categorized data

  return (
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
  );
}

