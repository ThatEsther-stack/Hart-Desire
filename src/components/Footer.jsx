import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C1C1C] text-zinc-500 font-body px-4 sm:px-6 lg:px-8 border-t border-zinc-900/60 py-8">
      <div className="max-w-3xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-widest uppercase">
        
        {/* Left Side: Logo Image & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
          
          {/* LOGO IMAGE PLACEHOLDER */}
          {/* Replace the src path with your local logo file path (e.g., src="/assets/logo.png") */}
          <img 
            src="/dark logo.png" 
            alt="Hart Desire Logo" 
            className="h-7 w-auto object-contain brightness-95 contrast-105"
          />

          {/* Subtle divider hidden on mobile */}
          <span className="hidden sm:inline text-zinc-800">|</span>
          
          {/* Copyright */}
          <span>© {currentYear} — All Rights Reserved.</span>
        </div>

        {/* Right Side: Back to Top Button */}
        <button
          onClick={scrollToTop}
          type="button"
          className="group flex items-center space-x-2 text-zinc-400 hover:text-[#C8A165] transition-colors duration-300"
        >
          <span>Back To Top</span>
          <div className="p-1.5 rounded-full bg-[#222222]/40 border border-zinc-800 group-hover:border-[#C8A165]/40 transition-colors duration-300">
            <ArrowUp className="w-3 h-3 transform group-hover:-translate-y-0.5 transition-transform duration-300" />
          </div>
        </button>

      </div>
    </footer>
  );
}