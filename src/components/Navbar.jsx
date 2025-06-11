import React, { use } from "react";
import logoImg from "../assets/image/logo.png";
import { Link, NavLink } from "react-router";
import { FaRegCircleUser } from "react-icons/fa6";
import { AuthContext } from "../context/AuthContext";
const Navbar = () => {
  const { user, signOutUser } = use(AuthContext);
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
            `text-lg ${isActive ? "underline font-semibold" : ""}`
          }
        >
          Home
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm px-8 my-4">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="lg:hidden gap-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="flex text-xl gap-0">
          <img className="hidden lg:block" src={logoImg} alt="" />
          <h2 className="text-2xl hidden lg:block lg:text-4xl font-bold [text-shadow:_7px_5px_9px_rgb(20,133,135)]">
            <span className="bg-gradient-to-r from-[#336bff] to-[#335cff] bg-clip-text text-transparent">
              Li
            </span>
            Quest
          </h2>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal">{links}</ul>
      </div>
      {/* navbar left */}
      <div className="navbar-end">
        {user ? 
          <Link onClick={handleSignOut }
            className="relative inline-flex items-center justify-start px-6 py-3 overflow-hidden font-medium transition-all bg-gray-50 rounded-4xl hover:bg-white group"
          >
            <span className="w-48 h-48 rounded rotate-[-40deg] bg-purple-600 absolute bottom-0 left-2 -translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>

            <span className="text-lg relative w-full flex items-center gap-2 text-left text-black transition-colors duration-300 ease-in-out group-hover:text-white">
              
              Sign Out
            </span>
          </Link>
         : 
          <Link
            to="/signIn"
            className="relative inline-flex items-center justify-start px-6 py-3 overflow-hidden font-medium transition-all bg-gray-50 rounded-4xl hover:bg-white group"
          >
            <span className="w-48 h-48 rounded rotate-[-40deg] bg-purple-600 absolute bottom-0 left-2 -translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9 group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0"></span>

            <span className="text-lg relative w-full flex items-center gap-2 text-left text-black transition-colors duration-300 ease-in-out group-hover:text-white">
              <FaRegCircleUser size="20px" />
              Sign In
            </span>
          </Link>
        }
      </div>
    </div>
  );
};

export default Navbar;
