import React from "react";
import { motion } from "motion/react";
// keeping your specific image import exactly as it was
import profileImage from "figma:asset/1d5b2a5dfd32f7a0a0d7a234a60bf083146363ea.png";

export function About() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* IMAGE COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative group cursor-pointer">
              <div className="w-80 h-80 mx-auto rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-2 border-blue-400/30 p-4 flex items-center justify-center overflow-hidden">
                {/* FIX: Switched to <motion.img> 
                   We are now using Framer Motion to handle the filter.
                   This bypasses CSS class issues entirely.
                */}
                <motion.img
                  src={profileImage}
                  alt="Sreekar Reddy P"
                  className="w-full h-full object-cover rounded-full"
                  // 1. Start completely Black & White
                  initial={{ filter: "grayscale(100%)", scale: 1 }} 
                  // 2. Animate to Color and Zoom slightly on hover
                  whileHover={{ filter: "grayscale(0%)", scale: 1.05 }} 
                  // 3. Smooth transition
                  transition={{ duration: 0.5 }} 
                />
              </div>
              
              {/* Rotating Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 border-2 border-dashed border-blue-400/20 rounded-full pointer-events-none"
              />
            </div>
          </motion.div>

          {/* TEXT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Developer & Full-Stack Engineer passionate
              about turning complex AI concepts into real-world
              impact through innovative, scalable systems.
            </h3>

            <p className="text-gray-300 text-base md:text-lg leading-relaxed">
              Thriving at the intersection of AI innovation and
              practical engineering, constantly exploring how
              agentic systems, advanced NLP, and full-stack
              architecture solve real challenges. Deep passion
              for machine learning and seamless deployments
              fuels transformation of ideas into intelligent,
              scalable applications—whether orchestrating
              multi-agent workflows or crafting responsive
              React-FastAPI experiences. Technical precision
              blends with creative problem-solving to push
              AI-driven development boundaries.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6 rounded-lg border border-blue-400/20"
            >
              <p className="text-blue-300 italic text-lg text-center">
                "Engineering tomorrow's intelligent systems,
                today."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}