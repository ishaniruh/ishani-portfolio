import { motion } from 'framer-motion';

const skillsData = [
  { category: 'Programming', items: ['C++', 'Python', 'Java', 'JavaScript', 'DSA'] },
  { category: 'Data & ML', items: ['Pandas', 'NumPy', 'scikit-learn', 'Hadoop'] },
  { category: 'Visualization', items: ['Power BI', 'Tableau', 'Excel'] },
  { category: 'Web', items: ['HTML', 'CSS', 'React', 'Node.js'] },
];

const Skills = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center py-24" id="skills">
      <motion.h2 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow"
      >
        Skills Galaxy
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        {skillsData.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className="glass-panel p-8 hover:shadow-neon transition-shadow duration-500"
          >
            <h3 className="text-2xl font-bold mb-6 text-neon-blue">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-4">
              {skillGroup.items.map((skill, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200 cursor-pointer shadow-sm hover:border-neon-purple hover:text-white"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
