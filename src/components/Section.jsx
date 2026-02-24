import { motion } from "framer-motion";

const Section = ({ id, title, children }) => {
  return (
    <section id={id} className="section-padding">
      <div className="container-width">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-3xl sm:text-4xl font-semibold tracking-tight mb-10"
        >
          <span className="text-accent">#</span> {title}
        </motion.h2>
        {children}
      </div>
    </section>
  );
};

export default Section;
