import React from 'react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 px-6 bg-slate-950 text-center">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-black tracking-tight sm:text-6xl text-slate-100">
          Engineering a Functional, <br />
          <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            High-Performance World
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          "Deploying secure, MrMattsmind-certified web architecture.<br />One app at a time."
        </p>

        <div className="pt-4 flex justify-center gap-4">
          <a 
            href="#projects" 
            className="px-6 py-3 text-sm font-semibold text-white bg-sky-600 rounded-lg hover:bg-sky-500 shadow-lg shadow-sky-500/20 transition-all duration-200"
          >
            Explore My Work
          </a>
          <a 
            href="https://github.com/Mattsmind" 
            target="_blank" 
            rel="noreferrer" 
            className="px-6 py-3 text-sm font-semibold text-slate-300 border border-slate-800 rounded-lg hover:border-slate-700 hover:text-white transition-all duration-200"
          >
            View GitHub
          </a>
        </div>
      </div>
    </section>
  );
}