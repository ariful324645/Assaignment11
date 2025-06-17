import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user, SignOut } = use(AuthContext);
  const handleBtnLogOut = () => {
    SignOut()
      .then((result) => {
        console.log(result);
        Swal.fire({
          position: "center",
          icon: "success",
          title: "LogOut successfully",
          showConfirmButton: false,
          timer: 1500,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="bg-[#F1F8E9] mb-4 ">
      <div className="navbar w-11/12 mx-auto   ">
        <div className="navbar-start ">
          {/* theme */}
          <label className="swap swap-rotate">
            {/* this hidden checkbox controls the state */}
            <input
              type="checkbox"
              className="theme-controller  bg-primary"
              value="light"
            />

            {/* sun icon */}
            <svg
              className="swap-off h-10 w-10 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
            </svg>

            {/* moon icon */}
            <svg
              className="swap-on h-10 w-10 fill-current"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
            </svg>
          </label>
          <img
            className="w-[50px] h-[50px] rounded-full "
            src="https://i.ibb.co/39n8VpTs/volunteer.webp"
            alt=""
          />
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu  menu-horizontal flex gap-1 items-center">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive && user ? "text-blue-600 underline" : ""
              }
            >
              <li>Home</li>
            </NavLink>
            <li>
              <details>
                <summary>
                  <NavLink>My Profile</NavLink>
                </summary>
                <ul className="px-3">
                  <NavLink
                    className={({ isActive }) =>
                      isActive && user ? "text-blue-600 underline" : ""
                    }
                    to="/addVolunteer"
                  >
                    <li>Add Volunteer need Post</li>
                  </NavLink>
                  <NavLink
                    className={({ isActive }) =>
                      isActive && user ? "text-blue-600 underline" : ""
                    }
                    to="/manageMyPost"
                  >
                    <li>Manage My Posts </li>
                  </NavLink>
                </ul>
              </details>
            </li>
            <NavLink
              className={({ isActive }) =>
                isActive && user ? "text-blue-600 underline" : ""
              }
              to="/allVolunteer"
            >
              <li>All volunteer Need posts</li>
            </NavLink>
          </ul>
        </div>
        <div className="navbar-end">
          {user ? (
            <div className="flex gap-4 items-center">
              <div className="relative group inline-block">
                <img
                  className="w-[50px] h-[50px] rounded-full object-cover cursor-pointer"
                  src={user.photoURL}
                  alt="User"
                />

                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 w-max whitespace-nowrap rounded bg-black bg-opacity-80 px-2 py-1 text-white text-xs opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 z-50">
                  {user.displayName}
                </div>
              </div>

              <button onClick={handleBtnLogOut} className="btn btn-warning">
                LogOut
              </button>
            </div>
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
