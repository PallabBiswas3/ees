export const fetchMembersData = async () => {
  try {
    const response = await fetch("/api/members");
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching members:", error);
    return [];
  }
};

export const categorizeMembers = (members) => {
  const categorizedMembers = {
    Professor: [],
    "General Secretary": [],
    Head: [],
    Member: [],
  };

  members.forEach((member) => {
    if (categorizedMembers[member.role]) {
      categorizedMembers[member.role].push(member);
    } else {
      categorizedMembers["Member"].push(member);
    }
  });

  return categorizedMembers;
};
