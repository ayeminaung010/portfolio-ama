"use client";
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiExternalLink, FiGithub, FiInfo } from "react-icons/fi";

const ProjectCard = ({ project, index }) => {
  const cardVariants = {
    hidden: { 
      opacity: 0,
      y: 20
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      className="group relative bg-white dark:bg-slate-800/50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl dark:shadow-slate-700/20 dark:hover:shadow-slate-700/40 border border-gray-100 dark:border-gray-700/50 backdrop-blur-sm transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project?.image}
          alt={project?.title}
          layout="fill"
          objectFit="cover"
          className="transform transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay with actions */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href={project?.github_link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm text-white transition-colors duration-300"
          >
            <FiGithub className="w-6 h-6" />
          </motion.a>
          {project?.demo_link && (
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href={project?.demo_link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm text-white transition-colors duration-300"
            >
              <FiExternalLink className="w-6 h-6" />
            </motion.a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          {project?.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
          {project?.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project?.tech_stack?.map((tech, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors duration-300"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Project Details Drawer */}
        {project?.showDetail && (
          <Drawer>
            <DrawerTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 w-full px-4 py-2 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-pink-500 dark:from-amber-400 dark:to-pink-400 text-white rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <FiInfo className="w-5 h-5" />
                View Details
              </motion.button>
            </DrawerTrigger>
            <DrawerContent>
              <div className="max-w-3xl mx-auto p-6">
                {project?.modules.map((module, index) => (
                  <DrawerHeader key={index} className="border-b dark:border-gray-700 pb-4 mb-4">
                    <DrawerTitle className="text-2xl font-bold bg-gradient-to-r from-amber-500 to-pink-500 dark:from-amber-400 dark:to-pink-400 bg-clip-text text-transparent">
                      {module}&apos;s Module Features
                    </DrawerTitle>
                    <DrawerDescription className="mt-4 space-y-2">
                      {module === "admin" ? (
                        <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
                          {project?.features?.admin?.map((feature, i) => (
                            <li key={i} className="text-base">{feature}</li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300">
                          {project?.features?.user?.map((feature, i) => (
                            <li key={i} className="text-base">{feature}</li>
                          ))}
                        </ul>
                      )}
                    </DrawerDescription>
                  </DrawerHeader>
                ))}
                <DrawerFooter>
                  <DrawerClose asChild>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors duration-300"
                    >
                      Close
                    </motion.button>
                  </DrawerClose>
                </DrawerFooter>
              </div>
            </DrawerContent>
          </Drawer>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
