import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

const Profile = () => {
  const navigate = useNavigate();
  const User = useSelector((user) => user.login);

  useEffect(() => {
    if (!User) {
      navigate("/");
    }
  }, [User, navigate]); // Added dependencies here

  if (!User) {
    return <div>Redirecting...</div>; // loading state
  }

  return <div>Profile</div>;
};

export default Profile;
