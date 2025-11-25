import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm py-3">
      <ul className="flex justify-center gap-10 text-lg font-semibold">

        <NavLink
          to="/task"
          className={({ isActive }) =>
            `cursor-pointer transition ${
              isActive ? "text-blue-600" : "hover:text-blue-600"
            }`
          }
        >
          Task
        </NavLink>

        <NavLink
          to="/approach"
          className={({ isActive }) =>
            `cursor-pointer transition ${
              isActive ? "text-blue-600" : "hover:text-blue-600"
            }`
          }
        >
          Approach
        </NavLink>

      </ul>
    </nav>
  );
};

export default Navbar;
