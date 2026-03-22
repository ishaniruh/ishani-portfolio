import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';

const educationData = [
  {
    institution: 'Lovely Professional University',
    location: 'Punjab, India',
    degree: 'Bachelor of Technology - Computer Science and Engineering',
    score: 'CGPA: 7.1',
    duration: "Aug '23 - Present",
    color: 'from-blue-500 to-cyan-500'
  },
  {
    institution: 'Diya Public School',
    location: 'Shamli, U.P',
    degree: 'Intermediate',
    score: 'Percentage: 74%',
    duration: "Apr '21 - Mar '22",
    color: 'from-purple-500 to-pink-500'
  },
  {
    institution: 'Diya Public School',
    location: 'Shamli, U.P',
    degree: 'Matriculate',
    score: 'Percentage: 89%',
    duration: "Apr '19 - Mar '20",
    color: 'from-emerald-400 to-teal-500'
  }
];

const Education = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center py-24" id="education">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-bold mb-20 text-center text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow"
      >
        Education History
      </motion.h2>

      <div className="flex flex-col gap-10 w-full max-w-4xl px-4 relative before:absolute before:inset-0 before:ml-6 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-neon-blue before:via-neon-purple before:to-transparent">
        {educationData.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className={`relative flex items-center justify-between md:justify-normal group ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Timeline node */}
            <div className={`flex items-center justify-center w-12 h-12 rounded-full border border-neon-blue bg-dark shadow-[0_0_15px_rgba(0,243,255,0.4)] z-10 text-neon-blue shrink-0 ml-0 md:ml-auto md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2`}>
              <GraduationCap size={20} />
            </div>

            {/* Card */}
            <div className={`glass-panel p-6 w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] hover:shadow-neon transition-all ml-4 md:ml-0 overflow-hidden relative group`} >
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${edu.color}`}></div>
              <div className="flex justify-between items-start mb-2 flex-col xl:flex-row">
                <h3 className="font-bold text-xl text-white">{edu.institution}</h3>
                <span className="text-neon-blue text-sm font-semibold whitespace-nowrap">{edu.duration}</span>
              </div>
              <p className="text-neon-purple font-medium text-lg mb-1">{edu.degree}</p>
              <div className="flex justify-between items-center text-gray-400 text-sm mt-4">
                <p className="flex items-center gap-1.5"><MapPin size={14} className="text-neon-blue" /> {edu.location}</p>
                <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full font-bold text-gray-200 shadow-sm">{edu.score}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
