import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiFacebook } from "react-icons/fi";
import Section from "./Section";

const socials = [
  { icon: FiGithub, href: "https://github.com/freyds188", label: "GitHub" },
  { icon: FiLinkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
  { icon: FiFacebook, href: "https://facebook.com/drin.eighteen", label: "Facebook" },
  { icon: FiMail, href: "mailto:fradesaldrin18@gmail.com", label: "Email" }
];

const Contact = () => {
  return (
    <Section id="contact" title="Contact">
      <div className="grid lg:grid-cols-2 gap-10">
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <input type="text" placeholder="Name" className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-accent" required />
          <input type="email" placeholder="Email" className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-accent" required />
          <textarea placeholder="Message" rows="5" className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-accent" required />
          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col justify-center"
        >
          <p className="text-white/75 leading-relaxed mb-6">
            Open to freelance projects, full-time roles, and collaborations. Feel free to reach out through the form or social channels.
          </p>
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="p-3 border border-white/20 text-white/80 hover:text-accent hover:border-accent transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

export default Contact;
