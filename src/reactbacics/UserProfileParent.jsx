import React, { useState } from "react";
import UserProfileChild from "./UserProfileChild";
import "./userprofile.css";

function UserProfileParent() {
  const [showProfile, setShowProfile] = useState(true);

  const user = {
    name: "Jane Doe",
    age: 28,
    location: "New York City",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
  };

  return (
    <div className="container">
      <h1>User Profile Card</h1>

      <button
        className="btn"
        onClick={() => setShowProfile(!showProfile)}
      >
        {showProfile ? "Hide Profile" : "Show Profile"}
      </button>

      {showProfile && <UserProfileChild user={user} />}
    </div>
  );
}

export default UserProfileParent;