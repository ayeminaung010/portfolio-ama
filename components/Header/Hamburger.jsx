"use client";
import React, { useRef, useState } from "react";
import { Spiral } from "hamburger-react";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import Link from "next/link";
import { useClickAway } from "react-use";
import { useTheme } from "next-themes";

const Hamburger = () => {
  const [isOpen, setOpen] = useState(false);
  const ref = useRef(null);
  const { theme } = useTheme();

  useClickAway(ref, () => setOpen(false));

  return (
    <div ref={ref}>
      <Spiral toggled={isOpen} toggle={setOpen} className="z-40" color={`${theme === "dark" ? "white" : "black"}`} />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className=" fixed left-0 shadow-4xl z-40 right-0 top-[4.5rem] p-5 pt-0 bg-gold dark:bg-black shadow"
          >
            <ul className=" flex gap-6 mt-4 flex-wrap flex-col py-5 text-start">
              <Link href={"/"}>
                <li className=" mobileNavItem">Home</li>
              </Link>
              <Link href={"/about"}>
                <li className=" mobileNavItem">About</li>
              </Link>
              <Link href={"/skills"}>
                <li className=" mobileNavItem">Skills</li>
              </Link>
              <Link href={"/education"}>
                <li className=" mobileNavItem">Education</li>
              </Link>
              <Link href={"/experience"}>
                <li className=" mobileNavItem">Experience</li>
              </Link>
              <Link href={"/project"}>
                <li className=" mobileNavItem">Project</li>
              </Link>
              <Link href={"/contact"}>
                <li className=" mobileNavItem">Contact</li>
              </Link>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Hamburger;
