import React from "react";
import "./Profile.css";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user_details"));

  return (
   <div className="container">
         <div className="profile-container">
      <h2 className="profile-heading">Account Settings</h2>

      <div className="profile-card">
        <div className="profile-top">
          <div className="profile-image-wrapper">
            <img src={user.image} alt="profile" className="profile-image" />
            <div className="camera-icon">📷</div>
          </div>

          <div>
            <h3 className="profile-name">{user.fullname}</h3>
            <p className="profile-email">{user.email}</p>
          </div>
        </div>

        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>
    </div>
   </div>
  );
}

export default Profile;