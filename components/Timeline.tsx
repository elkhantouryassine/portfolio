import React from 'react';
import { RESUME_DATA } from '../constants';

const Timeline: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <i className="fas fa-graduation-cap text-primary"></i> Education
            </h2>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {RESUME_DATA.education.map((edu, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-hover:bg-primary transition-colors shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                    </div>
                    <p className="text-sm text-primary font-medium mb-1">{edu.school}</p>
                    <time className="text-xs text-slate-400 font-mono">{edu.period}</time>
                  </div>
                </div>
              ))}
            </div>
          </div>

         
          <div>
             <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <i className="fas fa-award text-primary"></i> Certifications
            </h2>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="max-h-[600px] overflow-y-auto p-6 space-y-4 custom-scrollbar">
                    {RESUME_DATA.certifications.map((cert, index) => (
                        <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0">
                            <div className="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-600 shrink-0 mt-1">
                                <i className="fas fa-certificate text-sm"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">{cert.title}</h4>
                                <p className="text-xs text-slate-500 mt-1">
                                    <span className="font-semibold text-primary">{cert.provider}</span> • {cert.date}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Timeline;