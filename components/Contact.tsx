import React from 'react';
import { RESUME_DATA } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-slate-900 text-white py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div>
            <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
            <p className="text-slate-400 mb-8 text-lg">
              I am currently open for a 2-month summer internship opportunity starting July 1st.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-primary shrink-0">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Address</h4>
                  <p className="text-slate-400">{RESUME_DATA.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-primary shrink-0">
                  <i className="fas fa-phone"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Phone</h4>
                  <p className="text-slate-400">{RESUME_DATA.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-primary shrink-0">
                  <i className="fas fa-envelope"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold">Email</h4>
                  <a href={`mailto:${RESUME_DATA.email}`} className="text-slate-400 hover:text-white transition-colors">
                    {RESUME_DATA.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full blur-[80px] opacity-20"></div>
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Name</label>
                <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary outline-none focus:ring-1 focus:ring-primary" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Email</label>
                <input type="email" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary outline-none focus:ring-1 focus:ring-primary" placeholder="email@example.com" />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-primary outline-none focus:ring-1 focus:ring-primary" placeholder="Hi Yassine..."></textarea>
              </div>
              <button className="w-full py-3 bg-primary hover:bg-blue-700 text-white font-bold rounded-lg transition-colors">
                Send Message
              </button>
            </form>
          </div> */}

        </div>
        
        <div className="border-t border-slate-800 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} {RESUME_DATA.name}. All rights reserved.</p>
          <div className="flex gap-4">
            {RESUME_DATA.interests.map((interest, idx) => (
               <span key={idx} className="text-xs text-slate-600 bg-slate-800 px-2 py-1 rounded">{interest}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;