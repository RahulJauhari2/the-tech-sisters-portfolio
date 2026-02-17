
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillGrid from './components/SkillGrid';
import SisterSection from './components/SisterSection';
import AchievementBadge from './components/AchievementBadge';
import ContactSection from './components/ContactSection';
import AICareerAgent from './components/AICareerAgent';
import { Achievement, Skill, Project } from './types';

const App: React.FC = () => {
  const achievements: Achievement[] = [
    {
      title: "Jila Topper (Intermediate)",
      year: "2022",
      description: "Ranked 1st in the district for academic excellence in senior secondary education.",
      icon: "🏆"
    },
    {
      title: "Jila Topper (High School)",
      year: "2020",
      description: "Ranked 1st in the district with a record-breaking percentage.",
      icon: "🎖️"
    },
    {
      title: "Agentic AI Specialist",
      year: "2024",
      description: "Certified developer of autonomous AI agents and LLM-integrated systems.",
      icon: "🤖"
    }
  ];

  const skills: Skill[] = [
    { name: "DSA (C++)", level: 95, category: 'DSA' },
    { name: "PHP (Web Dev)", level: 90, category: 'Web' },
    { name: "Linux Administration", level: 85, category: 'System' },
    { name: "Agentic AI", level: 80, category: 'AI' },
    { name: "Advanced Excel", level: 92, category: 'Data' },
    { name: "MySQL", level: 88, category: 'Web' },
    { name: "React / TypeScript", level: 75, category: 'Web' },
    { name: "Automation (Python)", level: 82, category: 'AI' },
  ];

  const projects: Project[] = [
    {
      title: "AI-Driven Personal Assistant",
      description: "An agentic AI system that manages schedules and automates data entry via PHP/Linux scripts.",
      tags: ["Agentic AI", "PHP", "Linux"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "District Education Portal",
      description: "A secure web platform for tracking academic statistics, built during the BCA first year.",
      tags: ["PHP", "MySQL", "Web Dev"],
      image: "https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section - id="about" is inside Hero component */}
        <Hero />

        {/* Academic Excellence */}
        <section id="achievements" className="py-24 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">A Legacy of Academic Excellence</h2>
              <p className="mt-4 text-xl text-slate-600">Representing two sisters who consistently top their district charts.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {achievements.map((item, idx) => (
                <AchievementBadge key={idx} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* The Sisters Duo - id="about-sisters" is inside SisterSection component */}
        <SisterSection />

        {/* Technical Mastery */}
        <section id="skills" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900">Technical Expertise</h2>
              <p className="mt-4 text-xl text-slate-600">Bridging the gap between traditional DSA and modern Agentic AI.</p>
            </div>
            <SkillGrid skills={skills} />
          </div>
        </section>

        {/* Portfolio Projects */}
        <section id="projects" className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold">Featured Projects</h2>
              <p className="mt-4 text-xl text-slate-400">Practical applications of BCA learning and advanced tech stacks.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {projects.map((project, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-3xl bg-slate-800 transition-all hover:shadow-2xl hover:shadow-indigo-500/10">
                  <div className="overflow-hidden h-64">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-slate-400 mb-6">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-indigo-500/10 text-indigo-400 rounded-full text-xs font-semibold border border-indigo-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact - id="contact" is inside ContactSection component */}
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6 flex justify-center gap-6">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">LinkedIn</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">GitHub</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Twitter</a>
          </div>
          <p className="text-slate-500 text-sm">© 2024 The Tech Sisters. All rights reserved. BCA Excellence Hub.</p>
        </div>
      </footer>

      {/* Floating AI Agent */}
      <AICareerAgent />
    </div>
  );
};

export default App;
