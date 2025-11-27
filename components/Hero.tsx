import React from 'react';
import { Timer, GraduationCap, Trophy, User } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1920/1080?grayscale&blur=2"
          alt="Jay Hou Swimming Start"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-800/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center gap-12 mt-10 mb-10">
        
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left text-white space-y-6">
          <div>
            <span className="inline-block px-3 py-1 bg-secondary text-white text-xs font-bold tracking-widest uppercase rounded-full mb-4">
              Class of 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              JAY HOU
            </h1>
            <h2 className="text-2xl md:text-3xl font-light text-slate-300 mt-2">
              50 Free: <span className="text-white font-semibold">22.01 (SCY)</span> | Olympic Trials Qualifier
            </h2>
          </div>

          <blockquote className="border-l-4 border-accent pl-4 italic text-lg text-slate-200 max-w-2xl">
            "Discipline in the water, curiosity in the classroom, and breakthrough performance everywhere in between."
          </blockquote>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="flex items-center justify-center md:justify-start mb-2 text-accent">
                <GraduationCap size={24} />
              </div>
              <div className="text-2xl font-bold">3.95</div>
              <div className="text-xs text-slate-300 uppercase tracking-wider">GPA (Unweighted)</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="flex items-center justify-center md:justify-start mb-2 text-accent">
                <Timer size={24} />
              </div>
              <div className="text-2xl font-bold">48.2</div>
              <div className="text-xs text-slate-300 uppercase tracking-wider">100 Free SCY</div>
            </div>
             <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="flex items-center justify-center md:justify-start mb-2 text-accent">
                <Trophy size={24} />
              </div>
              <div className="text-2xl font-bold">6'1"</div>
              <div className="text-xs text-slate-300 uppercase tracking-wider">Height</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20">
              <div className="flex items-center justify-center md:justify-start mb-2 text-accent">
                <User size={24} />
              </div>
              <div className="text-2xl font-bold">C. Coach</div>
              <div className="text-xs text-slate-300 uppercase tracking-wider">Head Coach</div>
            </div>
          </div>
        </div>

        {/* Hero Image / Portrait */}
        <div className="flex-shrink-0 w-64 h-64 md:w-96 md:h-96 relative">
          <div className="absolute inset-0 bg-secondary rounded-2xl rotate-6 transform translate-x-4 translate-y-4"></div>
          <img
            src="https://picsum.photos/seed/swimmer/600/800" 
            alt="Jay Hou Portrait"
            className="relative w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white"
          />
        </div>

      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block text-white/50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
