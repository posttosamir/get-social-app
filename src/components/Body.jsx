import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/singup/loginSlice";
import { useNavigate } from "react-router";

const Body = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [email, setEmail] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");

  const fetchUserAPI = async () => {
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          {
            username: "emilys",
            password: "emilyspass",
            // expiresInMins: 30, // optional, defaults to 60
          },
          { withCredentials: true }
        ),

        // Include cookies (e.g., accessToken) in the request
      });

      console.log("res", res);
      const data = await res.json();

      console.log("data", data);
      dispatch(
        login({
          data: data,
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        })
      );
      navigate("/profile");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center py-2">
      <div className="card bg-base-300 w-96 shadow-sm">
        <div className="card-body">
          <label className="floating-label">
            <input
              type="text"
              placeholder="Email"
              className="input input-md"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <span>Extra Small</span>
          </label>
          <label className="floating-label">
            <input
              type="text"
              placeholder="Password"
              className="input input-md"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span>Extra Small</span>
          </label>
          <p></p>
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={fetchUserAPI}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Body;
