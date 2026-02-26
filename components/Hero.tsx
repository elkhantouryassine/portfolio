import React from 'react';
import { RESUME_DATA } from '../constants';
import Typewriter from "../components/Typewriter";

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-slate-50">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-100 blur-3xl opacity-50"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-slate-200 blur-3xl opacity-50"></div>
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="lg:w-1/2 text-center lg:text-left">
             <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-primary uppercase bg-blue-100 rounded-full">
              Available for Internship
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
  Hello, I'm <br />
  <span className="text-primary">
     {RESUME_DATA.name} 
  </span>
</h1>
            <h2 className="text-xl lg:text-2xl text-slate-600 font-medium mb-8">
              {RESUME_DATA.title}
            </h2>
            <p className="text-lg text-slate-600 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {RESUME_DATA.objective}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a 
                href={`https://www.linkedin.com/in/yassine-el-khantour-7b250337b/`}
                className="px-8 py-4 bg-primary hover:bg-blue-800 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1"
              >
                Contact Me
              </a>
              <a 
                href="#skills"
                className="px-8 py-4 bg-white text-slate-700 border border-slate-200 hover:border-primary font-semibold rounded-lg shadow-sm transition-all hover:text-primary"
              >
                View Skills
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center lg:justify-end relative">
             <div className="relative w-72 h-72 lg:w-96 lg:h-96">
                <div className="absolute inset-0 bg-primary rounded-full opacity-10 animate-pulse"></div>
                <img 
                  src="components/medias/WhatsApp Image 2025-12-03 at 9.35.47 PM.jpeg" 
                  alt={RESUME_DATA.name}
                  className="w-full h-full object-cover rounded-full border-8 border-white shadow-2xl relative z-10"
                />
                
               
                <div className="absolute top-10 -left-10 bg-white p-4 rounded-xl shadow-lg z-20 hidden md:block animate-[bounce_3s_infinite]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-primary">
                      <i className="fas fa-code"></i>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Current focus</p>
                      <p className="font-bold text-slate-800">Full Stack</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-10 -right-4 bg-white p-4 rounded-xl shadow-lg z-20 hidden md:block animate-[bounce_4s_infinite]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <i className="fas fa-certificate"></i>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Enthusiast</p>
                      <p className="font-bold text-slate-800">Data Science & Ai</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;