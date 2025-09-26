import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { logout } from "../features/singup/loginSlice";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const User = useSelector((user) => user.login);
  console.log("User", User);

  // const { data } = useSelector((state) => state.login);
  // const datafromLocalStorage = localStorage.getItem("data");

  // useEffect(() => {
  //   if (!data && !datafromLocalStorage) {
  //     navigate("/");
  //   }
  // }, [navigate, data]);
  return (
    <div className="navbar bg-base-200 shadow-sm">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">Get-Social</a>
      </div>
      <div className="flex gap-2">
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              {User && (
                <img
                  alt="Tailwind CSS Navbar component"
                  // src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  src={User.image}
                />
              )}
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">
                Profile
                <span className="badge">New</span>
              </a>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <a onClick={() => dispatch(logout())}>Logout</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
