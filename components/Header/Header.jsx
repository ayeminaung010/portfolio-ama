"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Hamburger from "./Hamburger";
import "./Header.min.css";
import NavDeskstop from "./NavDeskstop";

const Header = () => {
  const { theme, setTheme } = useTheme();
  const [isDarkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Set initial dark mode state based on theme
    setDarkMode(theme === "dark");
    
    // Add scroll event listener
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [theme]);

  const toggleDarkMode = () => {
    if (theme === "dark") {
      setTheme("light");
      setDarkMode(false);
    } else {
      setTheme("dark");
      setDarkMode(true);
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 py-4 ${
        scrolled 
          ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg" 
          : "bg-transparent"
      } transition-all duration-300`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/">
              <span className="font-bold text-black dark:text-white text-xl flex items-center">
                <motion.span 
                  className="text-amber-500"
                  animate={{ 
                    opacity: [1, 0.7, 1],
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    repeatType: "reverse" 
                  }}
                >
                  &lt;
                </motion.span>
                <span className="mx-1 relative">
                  AYE MIN AUNG
                  <motion.span 
                    className="absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-amber-500 to-pink-600"
                    initial={{ width: "0%" }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </span>
                <motion.span 
                  className="text-amber-500"
                  animate={{ 
                    opacity: [1, 0.7, 1],
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: 0.5
                  }}
                >
                  &gt;
                </motion.span>
              </span>
            </Link>
          </motion.div>
          
          <div className="flex items-center">
            <NavDeskstop 
              toggleDarkMode={toggleDarkMode} 
              pathname={pathname} 
              isDarkMode={isDarkMode} 
              setDarkMode={setDarkMode} 
            />
            
            {/* mobile menu */}
            <div className="lg:hidden">
              <Hamburger />
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Header;
