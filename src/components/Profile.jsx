import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { userFromStorage } from "../features/singup/loginSlice";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.login);
  // const datafromLocalStorage = localStorage.getItem("data");

  // console.log("data in profile", data);

  // useEffect(() => {
  //   dispatch(userFromStorage());
  // }, []);

  // useEffect(() => {
  //   if (!data && !datafromLocalStorage) {
  //     navigate("/");
  //   }
  // }, [navigate, data]);

  useEffect(() => {
    dispatch(userFromStorage());
  }, [dispatch]);

  useEffect(() => {
    if (!data) {
      navigate("/");
    }
  }, [data, navigate]);

  if (!data) {
    return <div>Loading...</div>;
  }

  return <div>Profile</div>;
};
export default Profile;
