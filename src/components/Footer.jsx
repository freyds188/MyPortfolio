import { FiGithub, FiMail, FiLinkedin } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-6 px-4 sm:px-8 lg:px-16">
      <div className="container-width flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/60">
        <p>� {new Date().getFullYear()} ADF. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/freyds188" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
            <FiGithub />
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=fradesaldrin18@gmail.com" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
            <FiMail />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

