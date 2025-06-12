import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, SignOut } = use(AuthContext);
  const handleBtnLogOut = () => {
    SignOut()
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="bg-[#F1F8E9] ">
      <div className="navbar w-11/12 mx-auto  ">
        <div className="navbar-start ">
          <img
            className="w-[50px] h-[50px] rounded-full "
            src="https://i.ibb.co/39n8VpTs/volunteer.webp"
            alt=""
          />
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal flex gap-1 items-center">
            <NavLink>
              <li>Home</li>
            </NavLink>
            <li>
              <details>
                <summary>My Profile</summary>
                <ul className="p-8">
                  <NavLink>
                    <li>Add Volunteer need Post</li>
                  </NavLink>
                  <NavLink>
                    <li>Add Volunteer need Post</li>
                  </NavLink>
                </ul>
              </details>
            </li>
            <NavLink>
              <li>All volunteer Need posts</li>
            </NavLink>
          </ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <button onClick={handleBtnLogOut} className="btn btn-warning">
              LogOut
            </button>
          ) : (
            <div className="flex gap-2 mr-5">
              <Link to="/login">
                {" "}
                <button className="btn btn-success">Login</button>
              </Link>
              <Link to="/register">
                {" "}
                <button className="btn btn-info">Register</button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
