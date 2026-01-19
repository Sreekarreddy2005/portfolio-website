import React from "react";
import { motion } from "motion/react";
import { Github, Bot, Target, TrendingUp } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";

export function Projects() {
  const projects = [
    {
      title: "Hybrid AI Investment Committee",
      description:
        "An intelligent multi-agent AI investment analysis platform combining LSTM predictions, sentiment analysis, and RAG-powered SEC filings research",
      icon: Bot,
      tech: [
        "Python",
        "LangChain",
        "RAG",
        "Agentic AI",
        "OpenAI",
        "Streamlit",
      ],
      gradient: "from-blue-400 to-purple-500",
      github: "https://github.com/Sreekarreddy2005/Multi-Agent-AI-Investment-System",
    },
    {
      title: "Skill Mapper Platform",
      description:
        "AI Skill Mapper is an intelligent career tool designed to bridge the gap between a candidate's current skills and their dream job",
      icon: Target,
      tech: ["Python", "Machine Learning", "BERT", "FastAPI"],
      gradient: "from-purple-400 to-pink-500",
      github: "https://github.com/Sreekarreddy2005/AI-SKILL-MAPPER",
    },
    {
      title: "CryptoFolio Tracker",
      description:
        "Centralizes crypto tracking: CoinGecko API powers 200+ coin dashboard with Chart.js visuals, Tailwind responsive design (40% faster renders)",
      icon: TrendingUp,
      tech: [
        "React",
        "Tailwind",
        "Chart.js",
        "Node.Js",
        "Express.Js",
        "CoinGecko API",
      ],
      gradient: "from-green-400 to-blue-500",
      github: "https://github.com/Sreekarreddy2005/CryptoFolio",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6 relative">
      {/* Mesh Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Solving real problems with intelligent full-stack AI
            systems
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card className="bg-gray-900/50 border-gray-700/50 hover:border-blue-400/70 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 overflow-hidden relative h-full flex flex-col">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                <CardHeader className="relative flex-grow">
                  <div className="flex items-center justify-between mb-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`p-3 rounded-full bg-gradient-to-r ${project.gradient} bg-opacity-20 group-hover:shadow-lg group-hover:shadow-blue-400/50`}
                    >
                      <project.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-gray-400 hover:text-blue-400 hover:bg-blue-400/10 transition-all"
                      onClick={() =>
                        window.open(project.github, "_blank")
                      }
                    >
                      <Github size={18} />
                    </Button>
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300 mb-3">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative pb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-400/50 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}