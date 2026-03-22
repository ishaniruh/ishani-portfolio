import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center py-24 relative" id="contact">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel w-full max-w-4xl p-8 md:p-12 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue rounded-full filter blur-[100px] opacity-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-purple rounded-full filter blur-[100px] opacity-10 pointer-events-none"></div>

        <div className="relative z-10 text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Initialize <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Connection</span>
          </h2>
          <p className="text-gray-400 text-lg">Let's build something extraordinary together.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
          <div className="flex flex-col justify-center gap-8">
            <a href="mailto:ishaniruhela1@gmail.com" className="group flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-neon-blue group-hover:shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-shadow">
                <Mail size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-500">Email</span>
                <span className="text-lg">ishaniruhela1@gmail.com</span>
              </div>
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10">
              <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] transition-shadow">
                <Linkedin size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-500">LinkedIn</span>
                <span className="text-lg">/in/ishaniruhela</span>
              </div>
            </a>

            <a href="https://github.com" target="_blank" rel="noreferrer" className="group flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10">
              <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-neon-purple group-hover:shadow-[0_0_15px_rgba(188,19,254,0.4)] transition-shadow">
                <Github size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-500">GitHub</span>
                <span className="text-lg">@ishaniruhela</span>
              </div>
            </a>
          </div>

          <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all"
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all"
            />
            <textarea 
              rows={4}
              placeholder="Your Message..." 
              className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue focus:ring-1 focus:ring-neon-blue transition-all resize-none"
            ></textarea>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-lg shadow-neon hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] transition-shadow"
            >
              <Send size={20} /> Transmit Message
            </motion.button>
          </form>
        </div>
      </motion.div>
      <div className="absolute bottom-4 text-gray-600 text-sm">
        © 2026 Ishani Ruhela. Designed in Anti-Gravity.
      </div>
    </section>
  );
};

export default Contact;
