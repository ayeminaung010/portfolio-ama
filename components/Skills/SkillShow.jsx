import { backendSkills, frontendSkills, useTools } from "@/lib/data";
import { motion } from "framer-motion";
import Image from "next/image";

const SkillShow = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  const renderSkillSection = (title, skills) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mb-16"
    >
      <div className="flex items-center mb-8">
        <h3 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
          {title}
        </h3>
        <div className="flex-1 h-[2px] ml-6 bg-gradient-to-r from-indigo-600/20 to-transparent dark:from-indigo-400/20"></div>
      </div>
      
      <motion.div 
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            variants={item}
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
            }}
            className="relative bg-white dark:bg-slate-800/50 rounded-2xl p-6 backdrop-blur-sm border border-gray-100/20 dark:border-slate-700/50"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/[0.07] to-transparent dark:from-indigo-400/[0.07] rounded-2xl" />
            <div className="relative flex items-start space-x-4">
              {skill.image && (
                <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-indigo-100 dark:bg-slate-700/50 flex items-center justify-center p-2.5">
                  <div className="relative w-full h-full">
                    <Image
                      src={skill.image}
                      alt={skill.name}
                      fill
                      sizes="(max-width: 48px) 100vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{skill.name}</h4>
                <div className="relative w-full h-2 bg-gray-100 dark:bg-slate-700/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Proficiency</span>
                  <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{skill.value}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );

  return (
    <div className="space-y-8">
      {renderSkillSection("Frontend Development", frontendSkills)}
      {renderSkillSection("Backend Development", backendSkills)}
      {renderSkillSection("Tools & Technologies", useTools)}
    </div>
  );
};

export default SkillShow;
