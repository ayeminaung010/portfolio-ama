"use client";
import ExpCard from "@/components/Experience/ExpCard";
import Title from "@/components/Title/Title";
import { experiencesData } from "@/lib/data";
import { motion } from "framer-motion";

const ExperiencePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-800 py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Title title="Professional Experience" />
            <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
              My journey in software development, showcasing my professional growth and achievements.
            </p>
          </motion.div>
        </div>

        {/* Timeline Section */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-amber-500 via-pink-500 to-purple-500 dark:from-amber-400 dark:via-pink-400 dark:to-purple-400"></div>

          {/* Experience Cards */}
          <div className="space-y-16">
            {experiencesData?.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative ${
                  index % 2 === 0 ? 'md:pr-32' : 'md:pl-32 md:ml-auto'
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute top-8 left-[calc(50%-0.125rem)] w-3 h-3 rounded-full bg-amber-500 dark:bg-amber-400 shadow-lg"></div>
                
                <ExpCard 
                  companyName={experience.companyName}
                  positionName={experience.positionName}
                  duration={experience.duration}
                  location={experience.location}
                  responsibilities={experience.responsibilities}
                  projectNames={experience.projectNames}
                  index={index}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <motion.div 
          className="fixed top-40 right-10 w-64 h-64 bg-amber-300/10 dark:bg-amber-500/5 rounded-full blur-3xl z-0"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
        
        <motion.div 
          className="fixed bottom-40 left-10 w-80 h-80 bg-purple-300/10 dark:bg-purple-500/5 rounded-full blur-3xl z-0"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 2
          }}
        />
      </div>
    </div>
  );
};

export default ExperiencePage;
