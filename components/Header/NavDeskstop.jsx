import { motion } from "framer-motion";
import { DarkModeSwitch } from "react-toggle-dark-mode";
const { default: Link } = require("next/link");

const NavDeskstop = ({ pathname, isDarkMode, setDarkMode, toggleDarkMode }) => {
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/education", label: "Education" },
    { path: "/experience", label: "Experience" },
    { path: "/projects", label: "Projects" },
  ];

  return (
    <motion.ul 
      className="lg:flex flex-wrap items-center gap-8 hidden text-black dark:text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.1, delayChildren: 0.3 }}
    >
      {navItems.map((item, index) => (
        <motion.div
          key={item.path}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 * index }}
        >
          <Link
            href={item.path}
            className="relative group"
          >
            <li className={`font-medium px-2 py-1 transition-colors ${
              pathname === item.path 
                ? "text-amber-600 dark:text-amber-400" 
                : "text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400"
            }`}>
              {item.label}
              <span 
                className={`absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 transform transition-transform duration-300 ${
                  pathname === item.path 
                    ? "scale-x-100" 
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </li>
          </Link>
        </motion.div>
      ))}
      
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.7 }}
        whileHover={{ rotate: 15 }}
      >
        <DarkModeSwitch
          checked={isDarkMode}
          onChange={toggleDarkMode}
          size={28}
          moonColor="#f59e0b" 
          sunColor="#f59e0b"
          className="ml-2"
        />
      </motion.div>
    </motion.ul>
  );
};

export default NavDeskstop;
