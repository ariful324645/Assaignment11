import React from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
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
          <div className="flex gap-2 mr-5">
            <Link to="/login">
              {" "}
              <button className="btn btn-success">Login</button>
            </Link>
            <Link to='/register'>
              {" "}
              <button className="btn btn-info">Register</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
