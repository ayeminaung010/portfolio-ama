"use client";
const { default: Link } = require("next/link");
import { useTheme } from "next-themes";
import { DarkModeSwitch } from "react-toggle-dark-mode";
import "./Header.min.css";
import { useState } from "react";

const Header = () => {
  const { theme , setTheme} = useTheme();
  const [isDarkMode, setDarkMode] =  useState(false);
  const toggleDarkMode = () => {
    if(theme === "dark"){
      setTheme("light")
      setDarkMode(false)
    }else{
      setTheme("dark")
      setDarkMode(true)
    }
  };
  return (
    <nav className=" container mx-auto  text-white py-6 ">
      <div className="flex justify-between">
        <div className="">
          <span className=" font-bold  text-xl"> &lt; AYE MIN AUNG &gt;</span>
        </div>
        <div className="">
          <ul className=" flex gap-10 ">
            <Link href={"#"} className={"animoGradientBorder active"}>
              <li>Home</li>
            </Link>
            <Link href={"#"} className={"animoGradientBorder"}>
              <li>About</li>
            </Link>
            <Link href={"#"} className={"animoGradientBorder"}>
              <li>Skills</li>
            </Link>
            <Link href={"#"} className={"animoGradientBorder"}>
              <li>Education</li>
            </Link>
            <Link href={"#"} className={"animoGradientBorder"}>
              <li>Experience</li>
            </Link>
            <Link href={"#"} className={"animoGradientBorder"}>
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
        </div>
      </div>
    </nav>
  );
};

export default Header;
