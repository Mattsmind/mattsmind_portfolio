import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSlider from './components/ProjectSlider';
import About from './components/About';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500 selection:text-white">

      <Navbar />
      <Hero />
      <ProjectSlider />
      <About />
      
      {/* Footer Area */}
      <footer className="text-center py-12 text-xs text-slate-600 border-t border-slate-950 bg-slate-950">
        &copy; {new Date().getFullYear()} mrmattsmind.com. All assets serve statically from disk.
      </footer>
    </div>
  );
}