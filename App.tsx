import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import ChatWidget from './components/ChatWidget';
import Experience from "./components/experience";

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
     
      <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-slate-900 tracking-tight">
            Yassu's Portfolio<span className="text-primary"></span>
          </a>
          
          <div className="hidden md:flex gap-8">
            <a href="#home" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Home</a>
            <a href="#skills" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Skills</a>
            <a href="#experience" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Experience</a>
            <a href="#education" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Education</a>
            <a href="#contact" className="text-sm font-medium text-slate-600 ">Contact</a>
            

          </div>

           
        </div>
      </nav>

      <main>
        <Hero />
        <Skills />
        <Experience />
        <Timeline />
        <Contact />
      </main>

      <ChatWidget />
    </div>
  );
};

export default App;