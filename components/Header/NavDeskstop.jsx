import React from "react";
import { DarkModeSwitch } from "react-toggle-dark-mode";
const { default: Link } = require("next/link");

const NavDeskstop = ({pathname,isDarkMode,setDarkMode,toggleDarkMode}) => {
  return (
    <ul className=" lg:flex flex-wrap gap-10 hidden text-black dark:text-white  ">
      <Link
        href={"/"}
        className={`animoGradientBorder ${pathname === "/" && "active"}  `}
      >
        <li>Home</li>
      </Link>
      <Link
        href={"/about"}
        className={`animoGradientBorder ${pathname === "/about" && "active"}`}
      >
        <li>About</li>
      </Link>
      <Link
        href={"/skills"}
        className={`animoGradientBorder ${pathname === "/skills" && "active"}`}
      >
        <li>Skills</li>
      </Link>
      <Link
        href={"/education"}
        className={`animoGradientBorder ${
          pathname === "/education" && "active"
        }`}
      >
        <li>Education</li>
      </Link>
      <Link
        href={"/experience"}
        className={`animoGradientBorder ${
          pathname === "/experience" && "active"
        }`}
      >
        <li>Experience</li>
      </Link>
      <Link
        href={"/projects"}
        className={`animoGradientBorder ${
          pathname === "/projects" && "active"
        }`}
      >
        <li>Projects</li>
      </Link>
      <li>
        <DarkModeSwitch
          checked={isDarkMode}
          onChange={toggleDarkMode}
          size={25}
        />
      </li>
    </ul>
  );
};

export default NavDeskstop;
