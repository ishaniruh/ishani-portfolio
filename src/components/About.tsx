import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="min-h-[70vh] w-full flex flex-col justify-center items-center py-24" id="about">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl glass-panel p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row gap-8 items-center"
      >
        <motion.div 
          animate={{ y: [-15, 15, -15] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="w-48 h-48 md:w-64 md:h-64 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(188,19,254,0.6)] border border-neon-purple/50 shrink-0 relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue to-neon-purple opacity-20 mix-blend-overlay group-hover:opacity-10 transition-opacity"></div>
          <img src="/avatar.png" alt="Ishani Ruhela" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        </motion.div>
        
        <div className="flex-1">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white text-glow">
            About Me
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-6">
            I’m a passionate Computer Science student who loves turning raw data into meaningful insights and intelligent solutions. With experience in Machine Learning, Data Analytics, and Full Stack Development, I focus on building projects that solve real-world problems.
          </p>
          <p className="text-base md:text-lg text-gray-400 leading-relaxed">
            From analyzing large datasets to creating interactive dashboards and developing ML-powered systems, I enjoy the entire journey of transforming ideas into impactful applications. I’m always exploring new technologies and pushing my skills to create smarter, data-driven solutions.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
