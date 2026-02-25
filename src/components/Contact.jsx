import { motion } from "framer-motion";
import { useState } from "react";
import { FiGithub, FiMail, FiFacebook } from "react-icons/fi";
import Section from "./Section";

const socials = [
  { icon: FiGithub, href: "https://github.com/freyds188", label: "GitHub" },
  { icon: FiFacebook, href: "https://facebook.com/drin.eighteen", label: "Facebook" },
  { icon: FiMail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=fradesaldrin18@gmail.com", label: "Email" }
];

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("");

    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formsubmit.co/ajax/fradesaldrin18@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitStatus("Message sent successfully. Redirecting to landing page...");
      e.target.reset();

      setTimeout(() => {
        window.location.href = "/#hero";
      }, 1800);
    } catch {
      setSubmitStatus("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact" title="Contact">
      <div className="grid lg:grid-cols-2 gap-10">
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input type="hidden" name="_subject" value="New Portfolio Contact Message" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-accent"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-accent"
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="5"
            className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-accent"
            required
          />
          <button type="submit" className="btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
          {submitStatus ? <p className="text-sm text-white/80">{submitStatus}</p> : null}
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

