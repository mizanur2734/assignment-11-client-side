import React, { useContext } from "react";
import logoImg from "../assets/image/logo.png";
import { Link, NavLink } from "react-router-dom";
import { FaRegCircleUser } from "react-icons/fa6";
import { AuthContext } from "../context/AuthContext";
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        console.log("sign out user");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `text-base md:text-lg ${isActive ? "underline font-semibold" : ""}`
          }
        >
          Home
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 md:px-6 lg:px-8 py-4">
      {/* Navbar Start */}
      <div className="navbar-start">
        {/* Mobile Menu */}
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {links}
          </ul>
        </div>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            className="w-10 h-10 hidden sm:block object-contain"
            src={logoImg}
            alt="Logo"
          />
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold hidden sm:block [text-shadow:_7px_5px_9px_rgb(20,133,135)]">
            <span className="bg-gradient-to-r from-[#336bff] to-[#335cff] bg-clip-text text-transparent">
              Li
            </span>
            Quest
          </h2>
        </Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal space-x-2">{links}</ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end flex items-center gap-3">
        {/* Profile Icon */}
        <NavLink className="items-center">
          {user ? (
            <div className="relative group inline-block avatar avatar-online">
              <div className="w-10 md:w-11 rounded-full">
                <img
                  src={user.photoURL}
                  alt="Profile"
                  className="w-full h-full rounded-full"
                />
              </div>
              <h1
                className="absolute top-full left-1/2 translate-x-[-50%] mt-2 
                text-sm text-black rounded px-2 py-1 font-semibold bg-white 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300 
                whitespace-nowrap z-10"
              >
                {user.displayName}
              </h1>
            </div>
          ) : (
            <FaUserCircle size={28} className="text-gray-600" />
          )}
        </NavLink>

        {/* Auth Button */}
        {user ? (
          <button
            onClick={handleSignOut}
            className="btn btn-sm md:btn-md border-cyan-400 text-cyan-600  hover:bg-purple-700 transition-all duration-300 rounded-full px-4"
          >
            Sign Out
          </button>
        ) : (
          <Link
            to="/signIn"
            className="btn btn-sm md:btn-md border-cyan-400 text-cyan-600  border-1  hover:bg-purple-700 transition-all duration-300 rounded-full px-4 flex items-center gap-2"
          >
            <FaRegCircleUser />
            Sign In
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
