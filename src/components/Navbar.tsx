import { motion } from 'framer-motion';

const Navbar = () => {
  const links = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Resume', 'Contact'];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 glass-panel mt-4 mx-4 md:mx-12 px-6 py-4 flex justify-between items-center bg-dark/40 backdrop-blur-xl border-white/5"
    >
      <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-purple">
        IR_
      </div>
      <div className="hidden md:flex gap-8">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-gray-300 hover:text-white hover:text-glow transition-all duration-300"
          >
            {link}
          </a>
        ))}
      </div>
    </motion.nav>
  );
};

export default Navbar;
