"use client"

import Contact from "@/components/Home/Contact";
import HeroSection from "@/components/Home/HeroSection";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <main ref={containerRef} className="relative">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-800"></div>
        <motion.div 
          className="absolute top-0 left-0 w-full h-full"
          style={{ opacity }}
        >
          <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-amber-300/20 dark:bg-amber-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl"></div>
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="min-h-screen container mx-auto px-4">
        <div className="pt-20 md:pt-32 pb-16 relative">
          {/* Floating elements */}
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute top-20 right-10 w-20 h-20 hidden md:block"
          >
            <Image
              src="/svg/code-bracket.svg"
              alt="Code bracket"
              width={80}
              height={80}
              className="opacity-50 dark:opacity-30"
            />
          </motion.div>

          <motion.div
            animate={{ 
              y: [0, 20, 0],
              rotate: [0, -5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse",
              delay: 1
            }}
            className="absolute bottom-20 left-10 w-16 h-16 hidden md:block"
          >
            <Image
              src="/svg/curly-bracket.svg"
              alt="Curly bracket"
              width={64}
              height={64}
              className="opacity-50 dark:opacity-30"
            />
          </motion.div>

          {/* Main content */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 md:gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 min-w-[300px] z-10"
            >
              <HeroSection />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex-1 min-w-[300px] flex justify-center relative"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-pink-500/20 dark:from-amber-400/20 dark:to-pink-400/20 rounded-3xl blur-2xl transform -rotate-6"></div>
                <Image 
                  src="/svg/homePeople.svg"
                  width={500}
                  height={300}
                  priority={true}
                  alt="hero img"
                  className="drop-shadow-2xl relative z-10 transform hover:rotate-2 transition-transform duration-300"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Contact Section with parallax effect */}
      <motion.section
        style={{ y }}
        className="relative z-10 bg-white dark:bg-slate-800/50 backdrop-blur-lg py-20"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Contact/>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}
