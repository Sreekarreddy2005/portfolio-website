import React from "react";
import { motion } from "motion/react";
import { Code, Shield } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      title: "Java Developer Intern",
      company: "CodSoft",
      period: "Dec 2024 - Jan 2025",
      description:
        "Developed 4 complete Java applications including ATM simulator and currency converter supporting 150+ global currencies. Integrated live exchange rate APIs with sub-second response times. Applied OOP principles and collections framework to improve code reusability by 25%. Participated in code reviews, resolving 15+ functional issues. Followed complete SDLC from requirements to deployment.",
      icon: Code,
      skills: ["Java", "OOP", "REST APIs", "SDLC"],
      gradient: "from-blue-400 to-purple-500",
    },
    {
      title: "Cybersecurity Engineer Intern",
      company: "Cisco Networking Academy",
      period: "May 2024 - Jul 2024",
      description:
        "Conducted network vulnerability scans using Nessus, identifying 15+ critical security issues. Deployed Snort IDS that detected 100% of simulated cyber attacks. Implemented TCP/IP, SSL encryption, and VPN protocols for secure data transmission. Created detailed security assessment reports with remediation strategies and timelines. Analyzed network traffic patterns to reduce attack exposure",
      icon: Shield,
      skills: [
        "Nessus",
        "Snort IDS",
        "Network Security",
        "VPN/SSL",
      ],
      gradient: "from-green-400 to-blue-500",
    },
  ];

  return (
    <section className="py-20 px-6 relative" id="experience">
      {/* Mesh Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Experience Timeline
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Hands-on internships building real software and
            securing networks
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line - hidden on mobile, visible on desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 opacity-50" />

          <div className="space-y-8 md:space-y-0">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -50 : 50,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center mb-12 md:mb-20 ${
                  index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                }`}
              >
                {/* Timeline node - centered on desktop, left on mobile */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{
                    delay: index * 0.2 + 0.3,
                    duration: 0.5,
                  }}
                  viewport={{ once: true }}
                  className={`absolute hidden md:block left-1/2 transform -translate-x-1/2 w-5 h-5 bg-gradient-to-r ${exp.gradient} rounded-full border-4 border-gray-900 z-10 shadow-lg shadow-blue-500/50`}
                />

                {/* Content card */}
                <motion.div
                  whileHover={{ scale: 1.03, y: -5 }}
                  className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}
                >
                  <div className="bg-gray-900/60 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 hover:border-blue-400/70 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 group">
                    {/* Date badge */}
                    <div className="inline-block mb-4">
                      <span className="px-4 py-1.5 bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-300 rounded-full text-sm border border-purple-400/40 font-medium">
                        {exp.period}
                      </span>
                    </div>

                    <div className="flex items-start mb-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className={`p-3 bg-gradient-to-r ${exp.gradient} bg-opacity-20 rounded-lg mr-4 flex-shrink-0 group-hover:shadow-lg group-hover:shadow-blue-400/50 transition-shadow`}
                      >
                        <exp.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                          {exp.title}
                        </h3>
                        <p className="text-blue-400 font-medium">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-400/30 hover:bg-purple-500/30 hover:border-purple-400/50 transition-all"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}