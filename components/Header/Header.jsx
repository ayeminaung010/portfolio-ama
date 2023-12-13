"use client";
const { default: Link } = require("next/link");
import { useTheme } from "next-themes";
import { useState } from "react";
import { DarkModeSwitch } from "react-toggle-dark-mode";
import "./Header.min.css";
import { usePathname } from "next/navigation";

const Header = () => {
  const { theme , setTheme} = useTheme();
  const [isDarkMode, setDarkMode] =  useState(false);
  const pathname = usePathname()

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
    <nav className="  container mx-auto  text-white py-6 ">
      <div className="flex justify-between">
        <div className="">
          <span className=" font-bold  text-xl"> &lt; AYE MIN AUNG &gt;</span>
        </div>
        <div className="">
          <ul className=" flex gap-10 ">
            <Link href={"/"} className={`animoGradientBorder ${pathname === "/" && 'active'}`}>
              <li>Home</li>
            </Link>
            <Link href={"/about"} className={`animoGradientBorder ${pathname === "/about" && 'active'}`}>
              <li>About</li>
            </Link>
            <Link href={"/skills"} className={`animoGradientBorder ${pathname === "/skills" && 'active'}`}>
              <li>Skills</li>
            </Link>
            <Link href={"/education"} className={`animoGradientBorder ${pathname === "/education" && 'active'}`}>
              <li>Education</li>
            </Link>
            <Link href={"/experience"} className={`animoGradientBorder ${pathname === "/experience" && 'active'}`}>
              <li>Experience</li>
            </Link>
            <Link href={"/projects"} className={`animoGradientBorder ${pathname === "/projects" && 'active'}`}>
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
