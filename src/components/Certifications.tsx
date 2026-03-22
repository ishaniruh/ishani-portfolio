import { motion } from 'framer-motion';
import { FileBadge, ExternalLink } from 'lucide-react';

const certData = [
  {
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    date: "Jan '24",
    link: 'https://drive.google.com/file/d/1wPiDdie2yORDN119aY0TPNvUTJV5JBcm/view',
    glow: 'hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]',
    border: 'hover:border-neon-blue'
  },
  {
    title: 'Master Generative AI & ChatGPT',
    issuer: 'Udemy',
    date: "Aug '25",
    link: 'https://drive.google.com/file/d/17YtZ4lqDGxXRLyz6HUa1FTpG8tXrYiOw/view',
    glow: 'hover:shadow-[0_0_20px_rgba(188,19,254,0.4)]',
    border: 'hover:border-neon-purple'
  },
  {
    title: 'Python for Data Science',
    issuer: 'Board Infinity',
    date: "Jan '24",
    link: 'https://drive.google.com/file/d/1Jp3NoscYR3Ohk_rEW4BO32M84kGubvvq/view',
    glow: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]',
    border: 'hover:border-emerald-500'
  }
];

const Certifications = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center py-24" id="certifications">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow"
      >
        Certifications Archive
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl px-4">
        {certData.map((cert, idx) => (
          <motion.a
            href={cert.link}
            target="_blank"
            rel="noreferrer"
            key={idx}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 }}
            whileHover={{ y: -5 }}
            className={`block glass-panel p-8 relative overflow-hidden group border border-white/5 transition-all duration-300 ${cert.glow} ${cert.border}`}
          >
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
              <FileBadge size={40} className="text-gray-400 group-hover:text-white" />
            </div>
            
            <h3 className="font-bold text-xl text-white mb-2 relative z-10 pr-10">{cert.title}</h3>
            <p className="text-neon-blue font-semibold mb-6 relative z-10">{cert.issuer}</p>
            
            <div className="flex justify-between items-end relative z-10">
              <span className="text-gray-400 text-sm font-medium px-3 py-1 bg-white/5 rounded-full border border-white/10">
                {cert.date}
              </span>
              <div className="text-gray-400 group-hover:text-white transition-colors group-hover:translate-x-1 group-hover:-translate-y-1 transform duration-300">
                <ExternalLink size={20} />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
