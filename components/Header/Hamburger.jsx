"use client";
import React, { useState } from "react";
import { Spiral  } from "hamburger-react";
import "./Hamburger.css";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import Link from "next/link";

const Hamburger = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <Spiral  toggled={isOpen} toggle={setOpen} className="z-40" />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className=" fixed left-0 shadow-4xl z-40 right-0 top-[4.5rem] p-5 pt-0 bg-black shadow"
          >
            <ul className=" flex gap-5 mt-4 flex-wrap flex-col py-5 text-center">
              <li className=" mobileNavItem">
                <Link href={"#"}>Home</Link>
              </li>
              <li className=" mobileNavItem">
                <Link href={"#"}>About</Link>
              </li>
              <li className=" mobileNavItem">
                <Link href={"#"}>Skills</Link>
              </li>
              <li className=" mobileNavItem">
                <Link href={"#"}>Education</Link>
              </li>
              <li className=" mobileNavItem">
                <Link href={"#"}>Experience</Link>
              </li>
              <li className=" mobileNavItem">
                <Link href={"#"}>Project</Link>
              </li>
              <li className=" mobileNavItem">
                <Link href={"#"}>Contact</Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Hamburger;
