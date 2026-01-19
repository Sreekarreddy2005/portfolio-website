import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { TechStack } from './components/TechStack';
import { Contact } from './components/Contact';
import { NeuralBackground } from './components/NeuralBackground';
// Import the Navbar we just created
// Note: Check if your Navbar is in './components/ui/Navbar' or just './components/Navbar'
import { Navbar } from './components/ui/Navbar'; 

export default function App() {
  return (
    <div className="dark min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Background stays in the back */}
      <NeuralBackground />
      
      {/* Navbar sits on top of everything */}
      <Navbar />

      <div className="relative z-10">
        {/* We add IDs to these sections so the Navbar links know where to scroll */}
        
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="tech-stack">
          <TechStack />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </div>
    </div>
  );
}