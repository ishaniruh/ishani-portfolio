import { motion } from 'framer-motion';

const ResumeViewer = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center py-24 px-4" id="resume">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow"
      >
        My CV
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl glass-panel border border-neon-blue/40 shadow-[0_0_30px_rgba(0,243,255,0.3)] overflow-hidden rounded-2xl p-6 md:p-12 flex flex-col text-left bg-black/50"
      >
        {/* Header */}
        <div className="border-b border-neon-blue/30 pb-6 mb-6">
          <h1 className="text-4xl font-bold text-white mb-4 tracking-wide">Ishani Ruhela</h1>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-gray-300 text-sm">
            <p>Email: <span className="text-neon-blue">ishaniruhela1@gmail.com</span></p>
            <p>Mobile: <span className="text-neon-blue">+91-8791195797</span></p>
            <p>LinkedIn: <span className="text-neon-purple">linkedin-ishani</span></p>
            <p>GitHub: <span className="text-neon-purple">ishaniruh</span></p>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple uppercase mb-3">Skills</h3>
          <ul className="text-sm text-gray-300 space-y-2">
            <li><span className="font-bold text-white">Languages:</span> C++, Python, Java, HTML, CSS, JavaScript, React, DSA</li>
            <li><span className="font-bold text-white">Libraries/Database:</span> Pandas, NumPy, Matplotlib, Seaborn, scikit-learn, MySQL</li>
            <li><span className="font-bold text-white">Tools/Platforms:</span> Power BI, Excel, Tableau, Git/GitHub</li>
            <li><span className="font-bold text-white">Soft Skills:</span> Problem-Solving Skills, Teamwork, Adaptability</li>
          </ul>
        </div>

        {/* Internship */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple uppercase mb-3">Internship</h3>
          <div className="flex justify-between items-start text-sm">
            <p className="font-bold text-white">AI & ML for Real-world Problem Solving | <span className="text-gray-400 font-normal">Flask, Python, HTML, Isolation Forest</span></p>
            <span className="text-neon-blue whitespace-nowrap">June' 25</span>
          </div>
          <ul className="list-disc list-inside text-sm text-gray-300 mt-2 space-y-1">
            <li>Acquired hands-on experience with core ML algorithms and workflows.</li>
            <li>Implemented machine learning models using Python libraries such as Pandas, NumPy, and scikit-learn.</li>
            <li>Practiced end-to-end ML pipelines, including data cleaning, training, testing, and performance optimization.</li>
          </ul>
        </div>

        {/* Projects */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple uppercase mb-3">Projects</h3>
          
          <div className="mb-4">
            <div className="flex justify-between items-start text-sm">
              <p className="font-bold text-white">Crowdsourced Civics Issue Reporting System | <span className="text-gray-400 font-normal">React, Next.js, Node</span></p>
              <span className="text-neon-blue whitespace-nowrap">Sep' 25</span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-300 mt-1">
              <li>Collaborated to integrate analytics, reporting features, and automated ML classification.</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="flex justify-between items-start text-sm">
              <p className="font-bold text-white">Analyzed the Electric Vehicle landscape | <span className="text-gray-400 font-normal">Power BI, Data Modeling</span></p>
              <span className="text-neon-blue whitespace-nowrap">Sep' 25</span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-300 mt-1">
              <li>Analyzed a dataset of 50,000+ EV data to uncover adoption patterns.</li>
            </ul>
          </div>

          <div>
            <div className="flex justify-between items-start text-sm">
              <p className="font-bold text-white">Analysis of School Infrastructure | <span className="text-gray-400 font-normal">Excel, Visualization</span></p>
              <span className="text-neon-blue whitespace-nowrap">Apr' 25</span>
            </div>
            <ul className="list-disc list-inside text-sm text-gray-300 mt-1">
              <li>Built Excel dashboards to visualize disparities by region, management type, and gender.</li>
            </ul>
          </div>
        </div>

        {/* Education & Certs - Compact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple uppercase mb-3">Education</h3>
            <ul className="text-sm text-gray-300 space-y-3">
              <li>
                <div className="flex justify-between"><span className="text-white font-bold">Lovely Professional University</span> <span className="text-neon-blue">Aug' 23 - Present</span></div>
                B.Tech in Computer Science; CGPA: 7.1
              </li>
              <li>
                <div className="flex justify-between"><span className="text-white font-bold">Diya Public School</span> <span className="text-neon-blue">Apr' 21 - Mar' 22</span></div>
                Intermediate; Percentage: 74%
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple uppercase mb-3">Certificates / Achievements</h3>
            <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
              <li><span className="text-white font-bold">Cloud Computing</span> | NPTEL (Jan' 24)</li>
              <li><span className="text-white font-bold">Generative AI & ChatGPT</span> | Udemy (Aug' 25)</li>
              <li><span className="text-white font-bold">Python for Data Science</span> | Board Infinity</li>
              <li className="text-neon-purple">Top 30 team selection in internal SIH</li>
              <li className="text-neon-purple">Co-organized Symposium 2.0 (Nov' 23)</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ResumeViewer;
