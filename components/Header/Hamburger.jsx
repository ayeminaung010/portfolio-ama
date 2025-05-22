"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Spiral } from "hamburger-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useClickAway } from "react-use";

const Hamburger = () => {
  const [isOpen, setOpen] = useState(false);
  const ref = useRef(null);
  const { theme } = useTheme();
  const pathname = usePathname();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/education", label: "Education" },
    { path: "/experience", label: "Experience" },
    { path: "/projects", label: "Projects" },
  ];

  useClickAway(ref, () => setOpen(false));

  const menuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div ref={ref} className="relative">
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Spiral 
          toggled={isOpen} 
          toggle={setOpen} 
          className="z-40" 
          color={`${theme === "dark" ? "white" : "black"}`} 
          size={24}
          duration={0.3}
        />
      </motion.div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
            className="fixed left-0 right-0 top-[4.5rem] p-5 bg-white/95 dark:bg-gray-900/95 shadow-lg backdrop-blur-sm border-t border-gray-200 dark:border-gray-800 z-40"
          >
            <motion.ul className="flex flex-col gap-3 py-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  variants={itemVariants}
                  onClick={() => setOpen(false)}
                >
                  <Link href={item.path}>
                    <li className={`px-4 py-3 rounded-lg transition-all duration-300 ${
                      pathname === item.path 
                        ? "bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border-l-4 border-amber-500" 
                        : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-amber-600 dark:hover:text-amber-400"
                    }`}>
                      {item.label}
                    </li>
                  </Link>
                </motion.div>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Hamburger;
