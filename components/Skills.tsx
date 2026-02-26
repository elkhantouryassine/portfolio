import React from 'react';
import { RESUME_DATA } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Technical Expertise</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESUME_DATA.skills.map((category, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300 border border-slate-100">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-primary text-sm">
                   {idx === 0 ? <i className="fas fa-code"></i> : 
                    idx === 1 ? <i className="fas fa-globe"></i> : 
                    idx === 2 ? <i className="fas fa-desktop"></i> : 
                    idx === 3 ? <i className="fas fa-pen-ruler"></i> : 
                    <i className="fas fa-database"></i>}
                </span>
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-3 py-1 bg-white text-slate-700 text-sm font-medium rounded-md border border-slate-200 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          
          <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300 border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-primary text-sm">
                <i className="fas fa-language"></i>
              </span>
              Languages
            </h3>
            <div className="space-y-4">
              {RESUME_DATA.languages.map((lang, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-slate-200 pb-2 last:border-0">
                  <span className="font-medium text-slate-700">{lang.language}</span>
                  <span className="text-sm text-slate-500 bg-white px-2 py-1 rounded border">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;