"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiCode, FiCoffee, FiHeart, FiUser } from "react-icons/fi";

const AboutPage = () => {
  const bioCards = [
    {
      icon: <FiUser className="w-6 h-6" />,
      title: "Who I Am",
      content: "A passionate full-stack developer with a keen eye for design and a love for creating seamless user experiences. Based in Myanmar, I bring ideas to life through code."
    },
    {
      icon: <FiCode className="w-6 h-6" />,
      title: "What I Do",
      content: "I specialize in building modern web applications using Next.js, React, and Node.js. My focus is on creating fast, responsive, and user-friendly applications that solve real-world problems."
    },
    {
      icon: <FiCoffee className="w-6 h-6" />,
      title: "How I Work",
      content: "I believe in clean code, agile methodologies, and continuous learning. My approach combines technical expertise with creative problem-solving to deliver exceptional results."
    },
    {
      icon: <FiHeart className="w-6 h-6" />,
      title: "Why I Code",
      content: "My passion for coding stems from the ability to create solutions that make a difference. I love the challenge of learning new technologies and pushing the boundaries of what&apos;s possible."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-pink-500/10 dark:from-amber-500/5 dark:to-pink-500/5"></div>
        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center relative z-10"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-500 to-pink-500 dark:from-amber-400 dark:to-pink-400 bg-clip-text text-transparent mb-6">
              About Me
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row items-center gap-12 mb-20"
        >
          <div className="w-full md:w-1/2">
            <div className="relative">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative z-10"
              >
                <Image
                  src="/images/profile.jpg"
                  width={500}
                  height={500}
                  alt="Profile"
                  className="rounded-3xl shadow-2xl"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-pink-500 rounded-3xl blur-2xl opacity-20 dark:opacity-40 transform -rotate-6 scale-105"></div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
                Hello, I&apos;m Aye Min Aung
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p>
                  I&apos;m a passionate full-stack developer with a strong foundation in modern web technologies. My journey in software development started with a curiosity about how things work on the internet, and it has evolved into a career where I create impactful digital solutions.
                </p>
                <p>
                  With expertise in both frontend and backend development, I specialize in creating seamless, user-centric applications that not only look great but also perform exceptionally well.
                </p>
                <p>
                  When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source projects, or sharing my knowledge with the developer community.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bio Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {bioCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white dark:bg-slate-800/50 backdrop-blur-lg rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-amber-500/10 to-pink-500/10 dark:from-amber-500/20 dark:to-pink-500/20 rounded-lg text-amber-600 dark:text-amber-400">
                  {card.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                  {card.title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {card.content}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
