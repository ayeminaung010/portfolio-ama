"use client";
import ProjectCard from "@/components/Projects/ProjectCard";
import Title from "@/components/Title/Title";
import { backendProjects, projects } from "@/lib/data";
import { motion } from "framer-motion";

const ProjectsPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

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
            <Title title="Project Showcase" />
            <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
              Explore my portfolio of projects, showcasing my expertise in both frontend and backend development.
            </p>
          </motion.div>
        </div>

        {/* Frontend Projects Section */}
        <section className="mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center mb-12"
          >
            <div className="h-[2px] flex-grow bg-gradient-to-r from-amber-500 to-transparent dark:from-amber-400"></div>
            <h2 className="text-3xl font-bold px-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-pink-500 dark:from-amber-300 dark:to-pink-400">
              Frontend Projects
            </h2>
            <div className="h-[2px] flex-grow bg-gradient-to-l from-pink-500 to-transparent dark:from-pink-400"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects?.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                totalProjects={projects.length}
                index={index}
              />
            ))}
          </motion.div>
        </section>

        {/* Backend Projects Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center mb-12"
          >
            <div className="h-[2px] flex-grow bg-gradient-to-r from-blue-500 to-transparent dark:from-blue-400"></div>
            <h2 className="text-3xl font-bold px-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 dark:from-blue-300 dark:to-purple-400">
              Backend Projects
            </h2>
            <div className="h-[2px] flex-grow bg-gradient-to-l from-purple-500 to-transparent dark:from-purple-400"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {backendProjects?.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default ProjectsPage;
