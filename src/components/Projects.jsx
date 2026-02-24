import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import Section from "./Section";
import { projects } from "../data/projects";

const Projects = () => {
  return (
    <Section id="projects" title="Projects">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{ y: -6, scale: 1.01 }}
            className="group border border-white/10 bg-white/5 overflow-hidden shadow-card"
          >
            <div className="h-44 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                loading="lazy"
              />
            </div>

            <div className="p-5">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="text-xs px-2 py-1 border border-white/20 text-white/80">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3">
              
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-secondary">
                  <FiGithub /> GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
