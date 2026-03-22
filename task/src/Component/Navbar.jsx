import React from "react";
import logo from "../assets/logo.jpg";
import profile from "../assets/profile.png"
import { Link } from "react-router";

function Navbar() {
  return (
    <header>
      <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-linear-to-r from-cyan-300 from-sky-700 to-blue-900">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <span className="flex items-center">
            <img
              src={logo}
              className="mr-3 h-15 rounded-full sm:h-9"
              alt="student task manager"
            />
            <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
              Student Task Manager
            </span>
          </span>
          <div className="flex items-center gap-8 lg:order-2">
            <div>
              <Link
                to="/dashboard"
                className="text-gray-800 border border-white dark:text-white hover:bg-gray-50  focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800"
              >
                Dashboard
              </Link>

              <Link
                to="/login"
                className="text-gray-800 dark:text-white hover:bg-gray-50  focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="text-gray-800 dark:text-white hover:bg-gray-50 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 dark:hover:bg-gray-700 focus:outline-none dark:focus:ring-gray-800"
              >
                Register
              </Link>
            </div>
            <div>
             <Link to="/profile"><img src={profile} className="mr-3 h-15 rounded-full sm:h-9"/></Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

