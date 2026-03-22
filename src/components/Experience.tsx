import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center py-24" id="experience">
      <motion.h2 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow"
      >
        Experience & Achievements
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full max-w-6xl">
        {/* Experience Side */}
        <div className="flex flex-col gap-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-neon-blue before:to-neon-purple">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full border border-neon-blue bg-dark shadow-[0_0_15px_rgba(0,243,255,0.5)] z-10 text-neon-blue shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ml-0 md:ml-auto">
              <Briefcase size={20} />
            </div>
            
            <div className="glass-panel p-6 w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] hover:shadow-neon transition-all ml-4 md:ml-0">
              <div className="flex items-center gap-2 text-neon-blue mb-2 text-sm font-semibold">
                <Calendar size={16} /> 2023 - Present
              </div>
              <h3 className="font-bold text-xl text-white mb-1">AI & ML Intern</h3>
              <p className="text-gray-400 text-sm">TechCorp Industries</p>
              <p className="text-gray-300 mt-4 text-sm leading-relaxed">
                Worked on developing machine learning models for predictive analysis, improving accuracy by 15%. Collaborated with data engineering team to optimize data pipelines.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Achievements Side */}
        <div className="flex flex-col gap-6 w-full">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-6 flex flex-col sm:flex-row gap-6 items-center shadow-lg border border-neon-purple/30 bg-gradient-to-r from-neon-purple/5 to-transparent"
          >
            <div className="w-16 h-16 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple shadow-[0_0_20px_rgba(188,19,254,0.4)] shrink-0">
              <Award size={32} />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-white">Smart India Hackathon</h3>
              <p className="text-neon-purple font-medium">Top 30 Finalist</p>
              <p className="text-gray-400 text-sm mt-2">Recognized for an innovative solution addressing civic issue reporting using ML.</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-6 flex flex-col sm:flex-row gap-6 items-center border border-neon-blue/30 bg-gradient-to-r from-neon-blue/5 to-transparent"
          >
            <div className="w-16 h-16 rounded-full bg-neon-blue/20 flex items-center justify-center text-neon-blue shadow-[0_0_20px_rgba(0,243,255,0.4)] shrink-0">
              <Award size={32} />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-white">Event Organizer</h3>
              <p className="text-neon-blue font-medium">University Tech Fest</p>
              <p className="text-gray-400 text-sm mt-2">Led a team of 20 to organize a 3-day tech symposium attended by 500+ students.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
