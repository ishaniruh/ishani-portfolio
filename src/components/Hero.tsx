import { motion } from 'framer-motion';
import { ChevronDown, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center text-center pt-20" id="home">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Hi, I'm <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow">
            Ishani Ruhela
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12">
          Turning <span className="text-white font-medium">Data</span> into <span className="text-neon-blue font-medium">Intelligent Solutions</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple font-semibold text-white shadow-neon transition-all hover:shadow-lg"
          >
            Explore Projects
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/Resume_Ishani_Ruhela.pdf"
            download="Ishani_Ruhela_CV.pdf"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue font-semibold text-white shadow-neon transition-all hover:shadow-lg flex items-center gap-2"
          >
            <Download size={20} /> Download CV
          </motion.a>
        </div>
      </motion.div>

      <motion.div 
        className="absolute bottom-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} className="text-gray-400" />
      </motion.div>
    </section>
  );
};

export default Hero;
