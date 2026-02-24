import { motion } from "framer-motion";
import Section from "./Section";
import { skills } from "../data/skills";

const About = () => {
  return (
    <Section id="about" title="About Me">
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-white/80 leading-relaxed"
        >
          Dedicated and detail-oriented Computer Science student with strong experience in Full-Stack Web Development (Laravel + React) and growing expertise in Machine Learning and AI systems. Passionate about building real-world systems including attendance monitoring platforms, health monitoring systems, and predictive ML applications. Strong problem-solving skills with the ability to work independently and in collaborative environments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-3"
        >
          {skills.map((skill) => (
            <span
              key={skill}
              className="border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/90 hover:border-accent hover:text-accent transition-colors"
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};

export default About;
