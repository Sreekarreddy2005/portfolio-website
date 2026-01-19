import React, { useState } from "react";
import { motion } from "motion/react";
// 1. Import EmailJS
import emailjs from "@emailjs/browser";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  MessageSquare,
  Phone,
  Loader2, // 2. Import a loader icon
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // 3. Add loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 4. YOUR EMAILJS CREDENTIALS (REPLACE THESE)
    const serviceId = "service_mr2oplj";
    const templateId = "template_hi39q1a";
    const publicKey = "YmwkotneSG9aUphzn";

    // 5. Map your state to the variables in your EmailJS Template
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_name: "Sreekar Reddy P",
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      // Success Feedback
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" }); // Reset form
    } catch (error) {
      console.error("Failed to send email:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      icon: Mail,
      label: "sreekarreddyp6@gmail.com",
      href: "mailto:sreekarreddyp6@gmail.com",
      color: "from-red-400 to-pink-400",
    },
    {
      icon: Phone,
      label: "+91 7995292909",
      href: "tel:+917995292909",
      color: "from-green-400 to-blue-400",
    },
    {
      icon: Github,
      label: "github.com/Sreekarreddy2005",
      href: "https://github.com/Sreekarreddy2005",
      color: "from-gray-600 to-gray-800",
    },
    {
      icon: Linkedin,
      label: "Sreekar Reddy P",
      href: "https://linkedin.com/in/sreekar-reddy-p-8bb249287/",
      color: "from-blue-400 to-blue-600",
    },
  ];

  return (
    <section className="py-20 px-6" id="contact">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
            Ready to build next-gen AI systems? Let's collaborate on agentic
            workflows, NLP platforms, or full-stack innovation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-gray-900/90 via-gray-800/50 to-black/50 backdrop-blur-xl border border-gray-700/50 hover:border-purple-400/60 transition-all duration-500 shadow-2xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center space-x-3 text-xl">
                  <MessageSquare className="text-purple-400 w-6 h-6" />
                  <span>Send Message</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-gray-900/70 border-gray-600/50 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-purple-400/30 h-12"
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-gray-900/70 border-gray-600/50 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-purple-400/30 h-12"
                      required
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      placeholder="Tell me about your AI/ML project..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="bg-gray-900/70 border-gray-600/50 text-white placeholder-gray-400 focus:border-purple-400 focus:ring-purple-400/30 resize-vertical min-h-[120px]"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting} // Disable while sending
                    className="w-full h-12 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:from-purple-600 hover:via-pink-600 hover:to-blue-600 text-white font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Profile & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8 flex flex-col justify-center"
          >
            {/* ... (Keep your Profile/Social code exactly the same) ... */}
            <div className="text-center">
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-44 h-44 mx-auto mb-6 relative group"
              >
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-pink-500/20 border-2 border-purple-400/40 shadow-2xl flex items-center justify-center text-5xl p-4">
                  👨‍💻
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 border-2 border-dashed border-purple-400/30 rounded-2xl -m-1"
                />
                <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-green-400 to-blue-400 text-xs px-3 py-1 rounded-full font-medium text-white shadow-lg">
                  Open to Collaborate
                </div>
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-purple-100 text-lg font-medium"
              >
                Building agentic AI + full-stack systems
              </motion.p>
            </div>

            {/* Social Links Card */}
            <Card className="bg-gradient-to-b from-gray-900/80 to-black/50 backdrop-blur-md border-gray-700/50 hover:border-blue-400/50">
              <CardHeader className="pb-4">
                <CardTitle className="text-white text-xl flex items-center space-x-2">
                  <span>📱 Quick Connect</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{
                      scale: 1.02,
                      x: 8,
                      backgroundColor: "rgba(168, 85, 247, 0.1)",
                    }}
                    viewport={{ once: true }}
                    className="group flex items-center space-x-4 p-4 rounded-xl border border-gray-700/50 hover:border-purple-400/50 bg-gray-900/30 hover:bg-gray-800/50 transition-all duration-300 cursor-pointer"
                  >
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-r ${social.color} bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300 shadow-lg`}
                    >
                      <social.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <span className="text-gray-200 font-medium block group-hover:text-white transition-colors">
                        {social.label}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20 pt-12 border-t border-purple-900/30"
        >
          <p className="text-gray-400 text-lg mb-2">
            © 2026 Sreekar Reddy Pindi. Building the future of AI engineering.
          </p>
          <p className="text-sm text-gray-500">
            Bangalore, India | B.Tech CS & AI @ Manipal Institute of Technology
          </p>
        </motion.div>
      </div>
    </section>
  );
}