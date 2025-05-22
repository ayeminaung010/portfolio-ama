"use client";
import Title from '@/components/Title/Title';
import { motion } from 'framer-motion';
import Image from 'next/image';

const educationData = [
  {
    id: 1,
    period: "2024 - Present",
    institution: "Mae Fah Luang University",
    degree: "Bachelor of Engineering in Software Engineering",
    description: "Currently pursuing a degree in Software Engineering, focusing on software design principles, algorithms, and development methodologies.",
    tags: ["Chiang Rai - Thailand"],
    image: "/svg/education-4.svg",
    bgColor: "bg-purple-500",
    textColor: "text-purple-600"
  },
  {
    id: 2,
    period: "2022 - 2023",
    institution: "Web Development",
    degree: "Professional Training",
    description: "Focused on modern web development technologies and best practices.",
    tags: null,
    image: "/svg/education-2.svg",
    bgColor: "bg-blue-500",
    textColor: "text-blue-600"
  },
  {
    id: 3,
    period: "2023",
    institution: "Java Web Development",
    degree: "Professional Training",
    description: "Specialized in Java-based web application development and enterprise solutions.",
    tags: ["ACE Inspiration"],
    image: "/svg/education-3.svg",
    bgColor: "bg-green-500",
    textColor: "text-green-600"
  },
  {
    id: 4,
    period: "2018 - 2020",
    institution: "Government Technical Institute ",
    degree: "Diploma in Electronic Communication",
    description: "Studied electronic communication principles, circuit design, and signal processing.",
    tags: ["Mawlamyine - Myanmar"],
    image: "/svg/education-1.svg",
    bgColor: "bg-amber-500",
    textColor: "text-amber-600"
  },
];

const EducationCard = ({ education, index }) => {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative mb-24 md:mb-32"
    >
      {/* Time period indicator */}
      <motion.div 
        className={`absolute top-0 ${isEven ? 'left-0 md:-left-4' : 'right-0 md:-right-4'} px-6 py-3 rounded-full ${education.bgColor} text-white font-medium shadow-lg z-10 transform hover:scale-105 transition-transform duration-300`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {education.period}
      </motion.div>
      
      {/* Main education card */}
      <div className={`flex flex-col md:flex-row items-center p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 shadow-xl dark:shadow-slate-700/20 hover:shadow-2xl transition-all duration-300 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
        {/* Image */}
        <motion.div 
          className="w-full md:w-2/5 flex justify-center mb-8 md:mb-0"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Image 
            src={education.image || "/svg/education-default.svg"} 
            width={240} 
            height={240} 
            alt={education.institution}
            className="drop-shadow-2xl dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] transform hover:rotate-2 transition-transform duration-300"
          />
        </motion.div>
        
        {/* Content */}
        <div className={`w-full md:w-3/5 ${isEven ? 'md:pl-8' : 'md:pr-8'} space-y-4`}>
          <motion.h2 
            className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-amber-500 to-pink-500 dark:from-amber-200 dark:to-pink-300 bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: index * 0.2 + 0.3 }}
            viewport={{ once: true }}
          >
            {education.institution}
          </motion.h2>
          
          <motion.h3 
            className={`text-xl md:text-2xl mb-4 font-medium ${education.textColor} dark:text-gray-200`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: index * 0.2 + 0.4 }}
            viewport={{ once: true }}
          >
            {education.degree}
          </motion.h3>
          
          <motion.p 
            className="text-gray-600 dark:text-gray-300 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: index * 0.2 + 0.5 }}
            viewport={{ once: true }}
          >
            {education.description}
          </motion.p>
          
          {education.tags && (
            <div className="flex flex-wrap gap-3 mt-6">
              {education.tags.map((tag, i) => (
                <motion.span 
                  key={i}
                  className={`px-4 py-2 rounded-full ${education.bgColor} text-white text-sm font-medium shadow-lg hover:shadow-xl transition-shadow duration-300`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + i * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Connecting line */}
      {index < educationData.length - 1 && (
        <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 translate-y-full w-1 h-16 bg-gradient-to-b from-amber-500 to-transparent dark:from-amber-300"></div>
      )}
    </motion.div>
  );
};

const EducationPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-16 relative">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <Title title="My Education Journey" />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-lg leading-relaxed"
          >
            Exploring my educational background and continued learning journey through formal education and professional training.
          </motion.p>
        </motion.div>

        {/* Floating decorative elements */}
        <motion.div 
          className="absolute top-40 right-10 w-64 h-64 bg-amber-300/10 dark:bg-amber-500/5 rounded-full blur-3xl z-0"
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
          className="absolute bottom-40 left-10 w-80 h-80 bg-blue-300/10 dark:bg-blue-500/5 rounded-full blur-3xl z-0"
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
        
        {/* Education Cards */}
        <div className="relative z-10 max-w-5xl mx-auto">
          {educationData.map((education, index) => (
            <EducationCard key={education.id} education={education} index={index} />
          ))}
        </div>

        {/* Skills acquired section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-32 p-8 md:p-12 rounded-2xl bg-white dark:bg-slate-800/50 backdrop-blur-sm border border-gray-100 dark:border-gray-700/50 shadow-xl dark:shadow-slate-700/20"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-8 bg-gradient-to-r from-amber-500 to-pink-500 dark:from-amber-200 dark:to-pink-300 bg-clip-text text-transparent text-center">Skills Acquired Through Education</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Software Development", icon: "💻" },
              { name: "Web Technologies", icon: "🌐" },
              { name: "Java Programming", icon: "☕" },
              { name: "Electronic Communication", icon: "📡" },
              { name: "Project Management", icon: "📊" },
              { name: "UI/UX Design", icon: "🎨" }
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-gray-50 dark:bg-slate-700/50 rounded-xl shadow-lg dark:shadow-slate-700/20 border border-gray-100 dark:border-gray-600/50 flex items-center gap-4 hover:shadow-xl transition-all duration-300"
              >
                <span className="text-3xl">{skill.icon}</span>
                <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EducationPage;
