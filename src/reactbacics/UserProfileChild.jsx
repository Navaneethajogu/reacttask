import React from "react";
import "./userprofile.css";

function UserProfileChild({ user }) {
  return (
    <div className="card">
      <img
        src={user.avatar}
        alt={user.name}
        className="avatar"
      />

      <h2>{user.name}</h2>
      <p>{user.location}</p>
      <p>Age: {user.age}</p>
    </div>
  );
}

export default UserProfileChild;