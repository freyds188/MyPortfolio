import { motion } from "framer-motion";
import { HiArrowNarrowRight } from "react-icons/hi";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen section-padding flex items-center pt-28">
      <div className="container-width">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-accent text-sm sm:text-base mb-3"
        >
          Full-Stack Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-4xl sm:text-6xl font-bold leading-tight max-w-4xl"
        >
          Hi, I'm <span className="text-accent">Aldrin Frades</span>. I build clean, modern web and mobile applications.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-6 max-w-2xl text-white/75 text-base sm:text-lg"
        >
          I design and develop fast, responsive, and user-focused interfaces with React and modern frontend tools.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 max-w-xs sm:max-w-none"
        >
          <a href="#projects" className="btn-primary">
            View Projects <HiArrowNarrowRight />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
