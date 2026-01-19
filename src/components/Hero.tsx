import React from 'react';
import { motion } from 'motion/react';
import { Brain, Cpu, Network, Layers, ArrowDown, Download } from 'lucide-react';

export function Hero() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      <div className="text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6">
            {"SREEKAR REDDY P".split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                className="inline-block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent"
                style={{ 
                  perspective: "1000px",
                  transformStyle: "preserve-3d"
                }}
                whileHover={{
                  scale: 1.2,
                  rotateY: 360,
                  transition: { duration: 0.5 }
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4"
          >
            AI & Full-Stack Engineer Portfolio
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto px-4"
          >
            Building intelligent systems with Machine Learning, NLP, and scalable full‑stack apps.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <button
              onClick={scrollToProjects}
              className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-semibold text-lg transition-all hover:shadow-lg hover:shadow-purple-500/50 hover:scale-105 flex items-center gap-2"
            >
              View Projects
              <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
            </button>
            
            {/* UPDATED: Download Resume Link */}
            <a
              href="/resume.pdf"  // Since we put it in 'public', this path works automatically
              download="Sreekar_Reddy_Resume.pdf" // The name of the downloaded file
              className="group px-8 py-3 rounded-full border-2 border-blue-400 text-blue-400 font-semibold text-lg transition-all hover:bg-blue-400/10 hover:shadow-lg hover:shadow-blue-400/30 hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              Download Resume
              <Download size={20} className="group-hover:translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 lg:gap-8 mb-12 px-4 max-w-4xl mx-auto"
        >
          {[
            { Icon: Brain, label: "AI/ML" },
            { Icon: Cpu, label: "NLP/LLM" },
            { Icon: Network, label: "Full-Stack" },
            { Icon: Layers, label: "Agents/RAG" }
          ].map(({ Icon, label }, index) => (
            <motion.div
              key={index}
              animate={{ 
                rotate: 360,
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, delay: index * 0.3 }
              }}
              className="flex flex-col items-center justify-center"
            >
              <div className="p-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 mb-3">
                <Icon size={28} className="text-blue-400" />
              </div>
              <span className="text-[10px] md:text-xs text-gray-400 text-center leading-tight mt-1">{label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="space-y-3 px-4"
        >
          <div className="text-lg md:text-xl text-gray-300 font-semibold">Computer Science & AI Student</div>
          <div className="text-sm md:text-base text-gray-400">
            B.Tech, Manipal Institute of Technology · Python · Java · FastAPI · React.js
          </div>
          <div className="text-sm md:text-base text-blue-300 font-medium leading-relaxed">
            Machine Learning - NLP & Multi‑Agent Systems - FastAPI & React - Streamlit Deployments
          </div>
        </motion.div>
      </div>
    </section>
  );
}