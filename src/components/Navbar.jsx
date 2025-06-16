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
