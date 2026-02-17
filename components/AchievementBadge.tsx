
import React from 'react';
import { Achievement } from '../types';

const AchievementBadge: React.FC<Achievement> = ({ title, year, description, icon }) => {
  return (
    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 hover:border-indigo-300 transition-all hover:shadow-xl hover:shadow-indigo-50 group">
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-xl font-bold text-slate-900 mb-1">{title}</h3>
      <span className="text-indigo-600 font-semibold text-sm mb-3 block">{year}</span>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
};

export default AchievementBadge;
