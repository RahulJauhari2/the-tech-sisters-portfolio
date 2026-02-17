
import React from 'react';

const SisterSection: React.FC = () => {
  return (
    <section id="about-sisters" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900">Meet the Founders</h2>
          <div className="mt-4 w-24 h-1 bg-indigo-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
            Combining academic rigor with practical engineering. Two sisters, one vision: building the future of Agentic AI and Web Systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
          {/* Lead Sister Card */}
          <div className="group relative flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 hover:border-indigo-300 transition-all duration-500 hover:shadow-2xl">
            <div className="relative h-96 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=800" 
                alt="Lead Sister - BCA Senior" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <span className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-full shadow-lg">
                  DISTRICT TOPPER #1
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-8">
                <h3 className="text-3xl font-bold text-white mb-1">Lead Developer</h3>
                <p className="text-indigo-300 font-medium">BCA Senior & AI Architect</p>
              </div>
            </div>
            <div className="p-10 flex-grow">
              <p className="text-slate-600 leading-relaxed mb-8">
                Specializing in high-performance C++ Algorithms and Agentic AI workflow automation. Known for ranking 1st in the district during Intermediate exams, bringing that same intensity to full-stack PHP development.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-400 uppercase font-bold mb-1">Core Mastery</p>
                  <p className="text-slate-900 font-bold">DSA (C++)</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-400 uppercase font-bold mb-1">Stack</p>
                  <p className="text-slate-900 font-bold">PHP & Linux</p>
                </div>
              </div>
            </div>
          </div>

          {/* Younger Sister Card */}
          <div className="group relative flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-slate-200 hover:border-emerald-300 transition-all duration-500 hover:shadow-2xl">
            <div className="relative h-96 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1594744803329-a584af1cae24?auto=format&fit=crop&q=80&w=800" 
                alt="Younger Sister - BCA Scholar" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                <span className="px-4 py-1.5 bg-emerald-600 text-white text-xs font-bold rounded-full shadow-lg">
                  DISTRICT TOPPER #1
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
              <div className="absolute bottom-6 left-8">
                <h3 className="text-3xl font-bold text-white mb-1">Junior Associate</h3>
                <p className="text-emerald-300 font-medium">BCA Rising Talent</p>
              </div>
            </div>
            <div className="p-10 flex-grow">
              <p className="text-slate-600 leading-relaxed mb-8">
                Following the legacy of excellence with a district top rank in High School. Rapidly mastering modern web technologies and Excel-based data analytics to support complex agentic AI infrastructure.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-400 uppercase font-bold mb-1">Key Focus</p>
                  <p className="text-slate-900 font-bold">Web Frameworks</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-xs text-slate-400 uppercase font-bold mb-1">Data</p>
                  <p className="text-slate-900 font-bold">Advanced Excel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SisterSection;
