"use client";

import { useTheme } from "next-themes";
import { useState } from "react";
import { DarkModeSwitch } from "react-toggle-dark-mode";
import "./Header.min.css";
import { usePathname } from "next/navigation";
import Hamburger from "./Hamburger";
import NavDeskstop from "./NavDeskstop";
import Link from "next/link";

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
    <nav className="  container mx-auto  text-white py-6 border-b border-b-black dark:border-b-white  ">
      <div className="flex flex-wrap items-center justify-between">
        <div className="">
          <Link href="/">
          <span className=" font-bold text-black dark:text-white  text-xl"> 
          <span className=" text-gold">&lt;</span>
           {" "} AYE MIN AUNG  {" "}
           <span className=" text-gold">&gt;</span>
           </span>
          </Link>
        </div>
        <div className="">
          <NavDeskstop toggleDarkMode={toggleDarkMode} pathname={pathname} isDarkMode={isDarkMode} setDarkMode={setDarkMode}  />
          {/* mobile menu */}
          <div className="lg:hidden flex ">
          <Hamburger />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
