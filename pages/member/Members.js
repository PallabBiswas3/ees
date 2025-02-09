import React from "react";
import MemberCards from "./MemberCards";

function Members() {
  return (
    <div className="member-page">
      <div className="heads">
        <h1>HEADS</h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-around",
            margin: "10px 10px",
          }}
        >
          <MemberCards />
          <MemberCards />
          <MemberCards />
          <MemberCards />
        </div>
      </div>
      <div className="heads">
        <h1>ADVISORS</h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-around",
            margin: "10px 10px",
          }}
        >
          <MemberCards />
          <MemberCards />
          <MemberCards />
          <MemberCards />
        </div>
      </div>
    </div>
  );
}

export default Members;