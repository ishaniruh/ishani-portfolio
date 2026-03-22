import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Crowdsourced Civics Issue Reporting & Resolution System',
    subtitle: 'Full-stack app with ML classification',
    desc: [
      'Examined citizen-reported civic issue data to identify complaint trends, high-frequency problem categories, and location-based hotspots for better decision-making.',
      'Collaborated with the development team to integrate analytics, reporting features, and automated classification into the full-stack system for improved response efficiency.',
      'Designed and implemented basic machine learning models to automatically classify reported issues and help prioritize cases based on urgency and severity.'
    ],
    tags: ['React', 'Next.js', 'Vercel', 'Node', 'ML Classification'],
    color: 'from-orange-500 to-red-500'
  },
  {
    title: 'Analyzed the Electric Vehicle Landscape',
    subtitle: 'Power BI dashboard with 50k+ data insights',
    desc: [
      'Analyzed a dataset of 50,000+ electric vehicle population data to uncover adoption patterns, geographic trends, and growth hotspots.',
      'Developed interactive Power BI dashboards to compare BEV vs PHEV adoption, manufacturer performance, and model-wise EV registrations.',
      'Applied data modeling and forecasting techniques to study EV adoption by model year and predict future electric vehicle growth trends.'
    ],
    tags: ['Power BI', 'Data Modeling', 'Data Visualization'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Analysis of School Infrastructure & Facilities',
    subtitle: 'Excel dashboard for regional comparison',
    desc: [
      'Investigated school infrastructure data from data.gov.in to assess facility gaps across regions.',
      'Built Excel dashboards to visualize disparities by region, management type, and gender.',
      'Delivered key insights to support data-driven planning and improve school facility standards.'
    ],
    tags: ['Excel', 'Data Visualization', 'Data Analysis'],
    color: 'from-green-400 to-emerald-600'
  },
  {
    title: 'AI Cybersecurity Threat Detection',
    subtitle: 'ML anomaly detection using Isolation Forest',
    desc: [
      'Developed a robust Machine Learning model using Isolation Forest to detect anomalous patterns and potential cybersecurity threats in network traffic data.',
      'Designed workflows for pre-processing large logs to isolate critical attack vectors.',
      'Continuously monitored efficiency and improved false-positive rates over time.'
    ],
    tags: ['Python', 'scikit-learn', 'Pandas'],
    color: 'from-blue-500 to-cyan-500'
  }
];

const Projects = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section className="min-h-screen w-full py-24" id="projects">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-bold mb-20 text-center text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow"
      >
        Projects Universe
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-6xl mx-auto px-4">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            layoutId={`project-${idx}`}
            onClick={() => setSelectedId(idx)}
            className="glass-panel p-8 cursor-pointer relative overflow-hidden group hover:shadow-neon transition-shadow duration-300 min-h-[250px] flex flex-col justify-end"
            whileHover={{ scale: 1.02, y: -10 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
            
            <motion.h3 className="text-2xl font-bold text-white mb-2 z-10 pr-4" layoutId={`title-${idx}`}>
              {project.title}
            </motion.h3>
            <motion.p className="text-neon-blue font-medium mb-4 z-10 text-sm md:text-base mr-4" layoutId={`subtitle-${idx}`}>
              {project.subtitle}
            </motion.p>
            
            <div className="flex gap-2 flex-wrap z-10">
              {project.tags.map(tag => (
                <span key={tag} className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/20 text-gray-300 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              layoutId={`project-${selectedId}`}
              className="bg-darker glass-panel border border-white/20 w-full max-w-3xl p-8 md:p-12 relative overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${projects[selectedId].color}`} />
              
              <button 
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-white hover:rotate-90 transition-transform"
              >
                <X size={28} />
              </button>

              <motion.h3 className="text-3xl font-bold text-white mt-4 mb-2 pr-8" layoutId={`title-${selectedId}`}>
                {projects[selectedId].title}
              </motion.h3>
              
              <motion.p className="text-neon-purple text-lg mb-8 font-semibold" layoutId={`subtitle-${selectedId}`}>
                {projects[selectedId].subtitle}
              </motion.p>

              <ul 
                className="text-gray-300 leading-relaxed mb-10 text-base md:text-lg list-disc list-inside space-y-3"
              >
                {projects[selectedId].desc.map((point, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    transition={{ delay: 0.2 + (i * 0.1) }}
                  >
                    {point}
                  </motion.li>
                ))}
              </ul>

              <div className="flex gap-6 mt-auto">
                <a href="#" className="flex items-center gap-2 text-white hover:text-neon-blue transition-colors px-4 py-2 bg-white/5 rounded-lg border border-transparent hover:border-neon-blue group">
                  <Github size={20} className="group-hover:scale-110 transition-transform" /> <span className="font-semibold">View Source</span>
                </a>
                <a href="#" className="flex items-center gap-2 text-white hover:text-neon-purple transition-colors px-4 py-2 bg-white/5 rounded-lg border border-transparent hover:border-neon-purple group">
                  <ExternalLink size={20} className="group-hover:scale-110 transition-transform" /> <span className="font-semibold">Live Demo</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
