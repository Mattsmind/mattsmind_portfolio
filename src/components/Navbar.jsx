import React, { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
        <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
            
            {/* Logo Brand area with integrated microchip brain SVG */}
            <div className="flex-shrink-0 flex items-center space-x-2 select-none">
                {/* Microchip Circuit Brain M Logo */}
                <svg 
                    className="w-7 h-7 text-sky-400 drop-shadow-[0_0_6px_rgba(56,189,248,0.5)]" 
                    viewBox="0 0 100 100" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Outer Hexagonal Microchip Base */}
                    <path d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z" stroke="currentColor" strokeWidth="3" className="opacity-40" strokeLinejoin="round" />
                    
                    {/* Circuit Node Traces */}
                    <circle cx="50" cy="18" r="2" fill="currentColor" />
                    <path d="M50 20 L50 30" stroke="currentColor" strokeWidth="2" className="opacity-60" />
                    <circle cx="23" cy="35" r="2" fill="currentColor" />
                    <path d="M25 36 L35 42" stroke="currentColor" strokeWidth="2" className="opacity-60" />
                    <circle cx="77" cy="35" r="2" fill="currentColor" />
                    <path d="M75 36 L65 42" stroke="currentColor" strokeWidth="2" className="opacity-60" />
                    
                    {/* Main 'M' Path */}
                    <path 
                        d="M30 72 L30 38 L50 58 L70 38 L70 72" 
                        stroke="currentColor" 
                        strokeWidth="6" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                    />
                    
                    {/* Internal Accent Grooves */}
                    <path d="M38 65 L38 48 L46 56" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />
                    <path d="M62 65 L62 48 L54 56" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />
                </svg>

                {/* Text Gradient */}
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                    MrMattsmind
                </span>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex space-x-8">
                <a href="#" className="text-sm font-medium text-sky-400 transition-colors">Home</a>
                <a href="https://vacancyvibe.mrmattsmind.com" className="text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors">VacancyVibe</a>
                <a href="https://github.com/Mattsmind" target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors">GitHub</a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
                <button 
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-400 hover:text-slate-100 focus:outline-none p-2"
                >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                </svg>
                </button>
            </div>

            </div>
        </div>

        {/* Mobile Drawer Dropdown */}
        {isOpen && (
            <div className="md:hidden bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 pt-2 pb-4 space-y-2">
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-sky-400 bg-slate-850">Home</a>
            <a href="https://vacancyvibe.mrmattsmind.com" className="block px-3 py-2 rounded-md text-base font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-800">VacancyVibe</a>
            <a href="https://github.com/Mattsmind" target="_blank" rel="noreferrer" className="block px-3 py-2 rounded-md text-base font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-800">GitHub</a>
            </div>
        )}
        </nav>         
    );
}