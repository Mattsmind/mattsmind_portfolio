import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-slate-950 border-b border-slate-900">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-start">

        {/* Left Column: Narrative Philosophy */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-slate-100 tracking-tight sm:text-3xl">
            Behind the Architecture
          </h2>
          <p className="text-slate-400 leading-relaxed">
            I am a self-taught full-stack developer specializing in the MERN stack and hardened Linux systems. My engineering approach centers on writing clean code, maintaining micro-resource efficiency, and establishing robust, predictable system architecture.
          </p>
          <p className="text-slate-400 leading-relaxed">
            Instead of relying on bloated frameworks or heavy third-party abstractions, I prefer to understand what is happening under the hood—from database validation layers down to the server kernel configuration. Every application I deploy is built to endure, optimize, and scale.
          </p>
        </div>

        {/* Right Column: Sticky Technical System Specs Blueprint Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl md:sticky md:top-24">
          <h3 className="text-sm font-mono font-semibold text-sky-400 uppercase tracking-wider">
            // System Specs
          </h3>
          <ul className="space-y-3 font-mono text-xs text-slate-300">
            <li className="grid grid-cols-[100px_1fr] gap-2 border-b border-slate-800 pb-1.5">
              <span className="text-slate-500">OS/Distros:</span>
              <span className="text-slate-100 font-medium text-right md:text-left">Ubuntu, Rocky, Alma, CentOS</span>
            </li>
            <li className="grid grid-cols-[100px_1fr] gap-2 border-b border-slate-800 pb-1.5">
              <span className="text-slate-500">Web Servers:</span>
              <span className="text-slate-100 font-medium text-right md:text-left">Nginx, Apache2</span>
            </li>
            <li className="grid grid-cols-[100px_1fr] gap-2 border-b border-slate-800 pb-1.5">
              <span className="text-slate-500">Databases:</span>
              <span className="text-slate-100 font-medium text-right md:text-left">MongoDB, Postgres, MySQL, SQLite</span>
            </li>
            <li className="grid grid-cols-[100px_1fr] gap-2 border-b border-slate-800 pb-1.5">
              <span className="text-slate-500">JS Stack:</span>
              <span className="text-slate-100 font-medium text-right md:text-left">MERN / Node.js</span>
            </li>
            <li className="grid grid-cols-[100px_1fr] gap-2 border-b border-slate-800 pb-1.5">
              <span className="text-slate-500">Networking:</span>
              <span className="text-slate-100 font-medium text-right md:text-left">Firewalld, UFW, Bash</span>
            </li>
            <li className="grid grid-cols-[100px_1fr] gap-2 pb-0.5">
              <span className="text-slate-500">Validation:</span>
              <span className="text-slate-100 font-medium text-right md:text-left">Joi Engine</span>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}