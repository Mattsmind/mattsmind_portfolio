import React, { useRef } from 'react';

const mockProjects = [
  {
    id: 1,
    title: 'VacancyVibe Live Demo',
    tags: ['MongoDB', 'Express', 'React', 'Node', 'Joi'],
    description: 'Full-stack retro motel management application featuring robust Joi validation pipelines, server-side data models, and active deployment execution.',
    liveUrl: 'https://vacancyvibe.mrmattsmind.com',
    status: 'Production'
  },
  {
    id: 2,
    title: 'Automated Seed Engine',
    tags: ['Node.js', 'Bash', 'Cron', 'Automation'],
    description: 'System automation suite tracking custom database generation metrics, localized logs, and cron-scheduled dataset updates across servers.',
    liveUrl: '#',
    status: 'Development'
  },
  {
    id: 3,
    title: 'DigitalFrost Architecture UI',
    tags: ['React', 'Tailwind v4', 'Vite', 'Frontend'],
    description: 'Component architecture testing sandbox deploying bleeding-edge utility frameworks and highly performant layouts.',
    liveUrl: '#',
    status: 'Prototype'
  }
];

export default function ProjectSlider() {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-16 bg-slate-900 border-t border-b border-slate-800/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-100 sm:text-3xl tracking-tight">Active Deployments</h2>
          <p className="text-sm text-slate-400 mt-1">Browse active development builds and production systems.</p>
        </div>

        {/* Outer Wrapper: Must be 'relative' and 'group' so arrows can position and animate */}
        <div className="relative group/slider">
          
          {/* Left Absolute Arrow Button */}
          <button 
            onClick={() => scroll('left')} 
            className="absolute left-[-20px] top-1/2 -translate-y-1/2 z-40 p-3 bg-slate-950/80 hover:bg-sky-600 border border-slate-800 hover:border-sky-500 rounded-full text-slate-400 hover:text-white shadow-xl backdrop-blur-sm transition-all opacity-0 group-hover/slider:opacity-100 hidden md:flex items-center justify-center pointer-events-auto"
            aria-label="Scroll Left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Absolute Arrow Button */}
          <button 
            onClick={() => scroll('right')} 
            className="absolute right-[-20px] top-1/2 -translate-y-1/2 z-40 p-3 bg-slate-950/80 hover:bg-sky-600 border border-slate-800 hover:border-sky-500 rounded-full text-slate-400 hover:text-white shadow-xl backdrop-blur-sm transition-all opacity-0 group-hover/slider:opacity-100 hidden md:flex items-center justify-center pointer-events-auto"
            aria-label="Scroll Right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* The Horizontal Slider Track */}
          <div 
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-2 px-8 select-none"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {mockProjects.map((project) => (
              <div 
                key={project.id}
                className="w-full sm:w-[360px] flex-shrink-0 bg-slate-950 border border-slate-850 rounded-2xl p-6 flex flex-col justify-between snap-start hover:border-sky-500/30 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className={`text-xs px-2.5 py-0.5 font-semibold rounded-full border ${
                      project.status === 'Production' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                      project.status === 'Development' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                      'bg-sky-500/10 text-sky-400 border-sky-500/20'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 space-y-4 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <a 
                    href={project.liveUrl} 
                    target={project.liveUrl !== '#' ? "_blank" : "_self"} 
                    rel="noreferrer"
                    className="block text-center w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-slate-900 border border-slate-800 hover:bg-sky-600 hover:text-white hover:border-sky-600 text-slate-200 transition-all duration-200"
                  >
                    Launch App &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}