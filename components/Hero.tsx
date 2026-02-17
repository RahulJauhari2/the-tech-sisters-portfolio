
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div id="about" className="relative bg-white pt-20 pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Open for Internships & Projects
            </div>
            <h1 className="text-5xl tracking-tight font-extrabold text-slate-900 sm:text-6xl md:text-7xl leading-[1.1]">
              The <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">BCA Sisters</span> <br/>
              <span className="text-slate-800">Academic Toppers.</span>
            </h1>
            <p className="mt-8 text-xl text-slate-600 leading-relaxed max-w-2xl">
              A unique synergy of two District Toppers. We combine deep-level C++ DSA mastery with robust PHP systems and cutting-edge Agentic AI development.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-xl text-white bg-slate-900 hover:bg-indigo-600 shadow-xl shadow-slate-200 transition-all duration-300 transform hover:-translate-y-1"
              >
                Hire the Duo
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-200 text-lg font-bold rounded-xl text-slate-700 bg-white hover:border-indigo-400 hover:text-indigo-600 transition-all duration-300"
              >
                View Portfolios
              </a>
            </div>
          </div>
          
          <div className="mt-16 lg:mt-0 lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-100 to-emerald-100 rounded-[2rem] blur-2xl opacity-50"></div>
              <div className="relative bg-white p-2 rounded-[2.5rem] shadow-2xl border border-slate-100 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                  alt="Tech Sisters Professional Concept" 
                  className="rounded-[2rem] grayscale hover:grayscale-0 transition-all duration-700 object-cover aspect-[4/5]"
                />
                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-md rounded-2xl border border-white/50 shadow-lg">
                  <p className="text-indigo-600 font-black text-sm uppercase tracking-tighter italic">"Excellence is a habit"</p>
                  <p className="text-slate-900 font-bold">Jila Toppers | BCA Scholars</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
