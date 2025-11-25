import React from "react";
import { NavLink } from "react-router-dom";

const ApproachNavbar = () => {
  return (
    <nav className="w-full bg-gray-100 py-3 shadow-sm">
      <ul className="flex justify-center gap-10 text-lg font-semibold">

        <NavLink
          to="/approach/1"
          className={({ isActive }) =>
            `cursor-pointer px-3 py-1 rounded transition ${
              isActive ? "bg-blue-600 text-white" : "hover:text-blue-600"
            }`
          }
        >
          Approach 1
        </NavLink>

        <NavLink
          to="/approach/2"
          className={({ isActive }) =>
            `cursor-pointer px-3 py-1 rounded transition ${
              isActive ? "bg-blue-600 text-white" : "hover:text-blue-600"
            }`
          }
        >
          Approach 2
        </NavLink>

        <NavLink
          to="/approach/3"
          className={({ isActive }) =>
            `cursor-pointer px-3 py-1 rounded transition ${
              isActive ? "bg-blue-600 text-white" : "hover:text-blue-600"
            }`
          }
        >
          Approach 3
        </NavLink>

      </ul>
    </nav>
  );
};

export default ApproachNavbar;
