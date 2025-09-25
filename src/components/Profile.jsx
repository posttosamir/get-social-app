import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { userFromStorage } from "../features/singup/loginSlice";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const data = useSelector((user) => user.login);

  console.log("data in profile", data);

  useEffect(() => {
    dispatch(userFromStorage());
  }, []);

  useEffect(() => {
    if (data.data === null) {
      navigate("/");
    }
  }, [data]);

  return <div>Profile</div>;
};

export default Profile;
