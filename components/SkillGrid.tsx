
import React from 'react';
import { Skill } from '../types';

interface Props {
  skills: Skill[];
}

const SkillGrid: React.FC<Props> = ({ skills }) => {
  const categories = Array.from(new Set(skills.map(s => s.category)));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map(cat => (
        <div key={cat} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            {cat} Expertise
          </h3>
          <div className="space-y-5">
            {skills.filter(s => s.category === cat).map(skill => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm font-medium mb-1.5">
                  <span className="text-slate-700">{skill.name}</span>
                  <span className="text-indigo-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="bg-indigo-600 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillGrid;
