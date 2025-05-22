"use client";
import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const ExpCard = ({
  companyName,
  positionName,
  duration,
  location,
  responsibilities,
  projectNames,
  index,
}) => {
  return (
    <div className="relative p-6 bg-white dark:bg-slate-800/50 rounded-xl shadow-lg hover:shadow-xl dark:shadow-slate-700/20 dark:hover:shadow-slate-700/40 border border-gray-100 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-300">
      {/* Company and Position */}
      <div className="mb-4">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-500 to-pink-500 dark:from-amber-400 dark:to-pink-400 bg-clip-text text-transparent">
          {companyName}
        </h3>
        <h4 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mt-1">
          {positionName}
        </h4>
      </div>

      {/* Duration and Location */}
      <div className="flex flex-wrap gap-4 mb-4 text-sm">
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <FiCalendar className="w-4 h-4" />
          <span>{duration}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <FiMapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
      </div>

      {/* Responsibilities */}
      <div className="mb-6">
        <h5 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-2">
          <FiBriefcase className="w-4 h-4" />
          Key Responsibilities
        </h5>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          {responsibilities}
        </p>
      </div>

      {/* Project Tags */}
      <div className="flex flex-wrap gap-2">
        {projectNames?.map((project, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="px-3 py-1 text-sm font-medium bg-gradient-to-r from-amber-500/10 to-pink-500/10 dark:from-amber-400/10 dark:to-pink-400/10 text-amber-700 dark:text-amber-300 rounded-full border border-amber-500/20 dark:border-amber-400/20 hover:border-amber-500/40 dark:hover:border-amber-400/40 transition-colors duration-300"
          >
            {project}
          </motion.span>
        ))}
      </div>

      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute transform rotate-45 bg-gradient-to-r from-amber-500/20 to-pink-500/20 dark:from-amber-400/20 dark:to-pink-400/20 w-16 h-16 -translate-y-8 translate-x-8"></div>
      </div>
    </div>
  );
};

export default ExpCard;
