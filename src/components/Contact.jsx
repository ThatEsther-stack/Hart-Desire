import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="Contact" className="scroll-mt-20 py-16 lg:py-24 bg-[#1C1C1C] text-white font-body px-4 sm:px-6 lg:px-8 border-t border-zinc-900">
      <div className="max-w-3xl mx-auto w-full text-left">
        
        {/* Minimalist Heading - Shifted Left */}
        <div className="mb-10">
          <p className="uppercase tracking-[0.3em] text-red-400 text-[10px] sm:text-xs mb-2 font-medium">/ Connect</p>
          <h2 className="text-2xl md:text-3xl font-serif tracking-widest uppercase">Get In Touch</h2>
          <div className="h-[1px] w-12 bg-red-400 mt-3"></div>
        </div>

        {/* Quick-Click Contact Row - Left Aligned */}
        <div className="flex flex-wrap justify-start items-center gap-6 sm:gap-10 text-xs tracking-widest uppercase text-zinc-400 mb-10">
          <a href="tel:+2348001234567" className="flex items-center space-x-2 hover:text-[#C8A165] transition-colors duration-300">
            <Phone className="w-3.5 h-3.5 text-red-400" />
            <span>+234 816 300 0200</span>
          </a>
          <a href="mailto:hello@vintagewines.com" className="flex items-center space-x-2 hover:text-[#C8A165] transition-colors duration-300">
            <Mail className="w-3.5 h-3.5 text-red-400" />
            <span>just@wines.com</span>
          </a>
          <div className="flex items-center space-x-2">
            <MapPin className="w-3.5 h-3.5 text-red-400" />
            <span>Lagos, Nigeria</span>
          </div>
        </div>

        {/* Ultra-Streamlined Micro Form - Left Aligned */}
        <form className="space-y-4 max-w-xl" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="Your Name"
              className="w-full bg-[#222222]/40 border border-zinc-800 text-xs p-3 text-white focus:outline-none focus:border-[#C8A165] transition-colors duration-300 rounded-sm" 
            />
            <input 
              type="email" 
              placeholder="Email Address"
              className="w-full bg-[#222222]/40 border border-zinc-800 text-xs p-3 text-white focus:outline-none focus:border-[#C8A165] transition-colors duration-300 rounded-sm" 
            />
          </div>
          <div className="relative">
            <textarea 
              rows="3" 
              placeholder="Your Message..."
              className="w-full bg-[#222222]/40 border border-zinc-800 text-xs p-3 pr-12 text-white focus:outline-none focus:border-[#C8A165] transition-colors duration-300 rounded-sm resize-none"
            ></textarea>
            
            {/* Embedded Action Button */}
            <button 
              type="submit" 
              className="absolute right-2 bottom-3 p-2 bg-black hover:bg-[#C8A165] text-zinc-400 hover:text-black rounded-sm border border-zinc-800 hover:border-[#C8A165] transition-all duration-300"
              title="Send Message"
            >
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}