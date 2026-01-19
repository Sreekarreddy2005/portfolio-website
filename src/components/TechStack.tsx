import React, { useState } from "react";
import { motion } from "motion/react";

export function TechStack() {
  const [hoveredSkill, setHoveredSkill] = useState<
    string | null
  >(null);

  const skillDescriptions: Record<string, string> = {
    Python:
      "Versatile language for AI/ML and backend development",
    Java: "Enterprise-grade OOP applications and systems",
    JavaScript:
      "Dynamic web applications and modern frameworks",
    C: "Low-level systems programming and performance optimization",
    LangGraph:
      "Multi-agent orchestration for complex AI workflows",
    LangChain: "Building powerful LLM-powered applications",
    "OpenAI GPT-4":
      "State-of-the-art language model integration",
    "FAISS RAG":
      "Efficient vector search for retrieval-augmented generation",
    "React.js": "Component-based UI development",
    FastAPI: "High-performance Python API framework",
    Streamlit: "Rapid ML/AI application prototyping",
    "Flask/Django":
      "Python web frameworks for production systems",
    "spaCy/BERT": "Advanced NLP and transformer models",
    "TensorFlow/PyTorch":
      "Deep learning frameworks for neural networks",
    "Pandas/NumPy": "Data manipulation and numerical computing",
    OpenCV: "Computer vision and image processing",
  };

  const techCategories = [
    {
      category: "Core Languages",
      skills: [
        { name: "Python", level: 90, icon: "🐍" },
        { name: "Java", level: 80, icon: "☕" },
        { name: "JavaScript", level: 80, icon: "⚡" },
        { name: "C", level: 80, icon: "⚙️" },
      ],
      gradient: "from-blue-400 to-cyan-500",
    },
    {
      category: "Agentic AI & LLMs",
      skills: [
        { name: "LangGraph", level: 95, icon: "🔗" },
        { name: "LangChain", level: 90, icon: "⛓️" },
        { name: "OpenAI GPT-4", level: 90, icon: "🧠" },
        { name: "FAISS RAG", level: 85, icon: "🗄️" },
      ],
      gradient: "from-purple-400 to-pink-500",
    },
    {
      category: "Full-Stack Deployment",
      skills: [
        { name: "React.js", level: 90, icon: "⚛️" },
        { name: "FastAPI", level: 95, icon: "🚀" },
        { name: "Streamlit", level: 90, icon: "📱" },
        { name: "Flask/Django", level: 85, icon: "🐍" },
      ],
      gradient: "from-green-400 to-emerald-500",
    },
    {
      category: "NLP/CV & Data",
      skills: [
        { name: "spaCy/BERT", level: 90, icon: "🤖" },
        { name: "TensorFlow/PyTorch", level: 90, icon: "🔥" },
        { name: "Pandas/NumPy", level: 90, icon: "📈" },
        { name: "OpenCV", level: 90, icon: "👁️" },
      ],
      gradient: "from-orange-400 to-red-500",
    },
  ];

  return (
    <section className="py-20 px-6 relative" id="techstack">
      {/* Mesh Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(236, 72, 153, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(236, 72, 153, 0.3) 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Tech Stack
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
            Agentic AI, NLP, and full-stack frameworks driving
            production systems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: categoryIndex * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-900/60 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-purple-400/70 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 group"
            >
              <h3
                className={`text-xl font-bold mb-6 text-center bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}
              >
                {category.category}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: categoryIndex * 0.15 + index * 0.1,
                    }}
                    viewport={{ once: true }}
                    className="relative"
                    onMouseEnter={() =>
                      setHoveredSkill(skill.name)
                    }
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <motion.div
                        whileHover={{ scale: 1.3, rotate: 15 }}
                        className="text-2xl"
                      >
                        {skill.icon}
                      </motion.div>

                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-white font-medium text-sm">
                            {skill.name}
                          </span>
                          <span
                            className={`text-sm font-semibold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}
                          >
                            {skill.level}%
                          </span>
                        </div>

                        <div className="w-full bg-gray-700/50 rounded-full h-2.5 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                              width: `${skill.level}%`,
                            }}
                            transition={{
                              duration: 1.2,
                              delay:
                                categoryIndex * 0.15 +
                                index * 0.1 +
                                0.3,
                              ease: "easeOut",
                            }}
                            viewport={{ once: true }}
                            className={`bg-gradient-to-r ${category.gradient} h-2.5 rounded-full shadow-lg relative`}
                            style={{
                              boxShadow:
                                hoveredSkill === skill.name
                                  ? `0 0 20px rgba(139, 92, 246, 0.6)`
                                  : `0 0 10px rgba(139, 92, 246, 0.3)`,
                            }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                          </motion.div>
                        </div>
                      </div>
                    </div>

                    {/* Tooltip */}
                    {hoveredSkill === skill.name && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute left-0 top-full mt-2 z-20 bg-gray-800/95 backdrop-blur-sm border border-purple-400/50 rounded-lg px-3 py-2 text-xs text-gray-200 shadow-lg shadow-purple-500/30 max-w-xs"
                      >
                        {skillDescriptions[skill.name]}
                        <div className="absolute -top-1 left-8 w-2 h-2 bg-gray-800 border-l border-t border-purple-400/50 transform rotate-45" />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}