import { MenuIcon, X } from 'lucide-react';
import React from 'react'
import { useState } from 'react';

export default function Navbar() {
  const[mobileMenuIsOpen, setMobileMenuIsOpen] =useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950 backdrop-blur-sm">
      <div className="mx-w-7xl max-auto px-4 sm:px-6 bg:px-8">
      <div className="flex justify-between items-center h-14 sm: h-16 md:h-20">
        <div className='flex items-center space-x-1 group cursor-pointer'>
      <div>
        <img src="/dark logo.png" 
        alt="HartDesire" className="w-6 h-6 sm: w-8 sm: h-8" />
      </div>
      <span className='text-lg sm:text-xl md:text-2xl font-medium'>
        <span className='text-white'>Hart</span>
        <span className='text-red-400'>Desire</span>
      </span>
      </div>
      {/* Nav Links */}
      <div className='hidden md:flex items-center space-x-6 lg:space-x-8'>
    <a href="#Testimonials" className='text-gray-300 hover:text-white text-sm lg:text-base transition-colors'>Testimonials</a>
    <a href="#Contact" className='text-gray-300 hover:text-white text-sm lg:text-base transition-colors'>Contact</a>
    <a href="#Shop" className='text-gray-300 hover:text-white text-sm lg:text-base transition-colors'>Shop</a>
      </div>

      <button className='md:hidden p-2 text-gray-300 hover:text-white'
      onClick={()=> setMobileMenuIsOpen((prev) => !prev)}>
        {mobileMenuIsOpen ? (<X className="w-5 h-5 sm:w-6 sm:h-6"/>) : (
        <MenuIcon className="w-5 h-5 sm:w-6 sm:h-6"/>
  )}
      </button>
      </div>
       </div>

       {mobileMenuIsOpen &&
        <div className='md:hidden bg-slate-900/95 backdrop-drop-lg border-t border-slate-800 animate-in slide-in-from-top duration-300'>
        <div className='px-4 py-4 sm:py-6 space-y-3 sm:space-y-4'>
            <a href="#Testimonials" 
            onClick={()=> setMobileMenuIsOpen(false)}
      className='block text-gray-300 hover:text-white text-sm lg:text-base'>Testimonials</a>
      <a href="#Contact" 
        onClick={()=> setMobileMenuIsOpen(false)}
      className='block text-gray-300 hover:text-white text-sm lg:text-base'>Contact</a>
      <a href="#Shop" 
      
      className='block text-gray-300 hover:text-white text-sm lg:text-base'>Shop</a>
      
        </div>
       </div>  }
    </nav>
  );
}


