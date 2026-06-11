import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e) {
      setMousePosition({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
   <>
    <section className='relative min-h-screen bg-[#1C1C1C] flex items-center justify-center pt-16
     sm:pt-17 px-4 sm:px-6 lg:px-8 overflow-hidden text-white font-body'>
      

      <div 
        className='absolute inset-0 opacity-20 pointer-events-none' 
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(200, 161, 101, 0.15), transparent 50%)`
        }} 
      />

      <div className='relative z-10 w-full px-6 sm:px-8 lg:px-16 w-full min-h-screen flex items-center py-12 lg:py-0'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full'>
          
        
          <div className='text-center lg:text-left lg:col-span-5 z-20'>
        
            <p className="uppercase tracking-[0.3em] text-red-400 text-xs sm:text-sm mb-6 font-medium">
             Hart Desire
            </p>

         
            <h1 className="font-display leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl mb-8 font-normal">
              Curated Wines <br />
              <span className="italic">for Every Occasion</span>
            </h1>


            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 font-light">
              Handpicked. Premium. Unforgettable. Elevate your celebrations with rich complexity, effortless elegance, and pure passion in every pour.
            </p>

          
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button className="bg-red-400 text-white-400 px-4 py-2 text-xs font-semibold sm:px-8 sm:py-3 sm:text-base uppercase tracking-wider rounded shadow-md hover:bg-[#b58f54] transition-all">
                Shop Wines
              </button>
              {/* <button className="border border-white/40 text-white px-4 py-2 text-sm font-medium text-sm sm:px-6 sm:py-3 sm:text-base uppercase tracking-wider hover:bg-white/10 transition-all">
                Explore Collection
              </button> */}
            </div>
          </div>

       
          <div className="mt-14 lg:mt-0 flex justify-center lg:justify-end lg:col-span-7 relative w-full h-full">
            
            <div className="relative w-full max-w-[320px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-none lg:w-[110%] lg:h-[85vh]">
              
      
              <div className="hidden lg:block absolute inset-y-0 -left-1 w-1/3 bg-gradient-to-r from-[#1C1C1C] to-transparent z-10" />
              
           
              <div className="hidden lg:block absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#1C1C1C] to-transparent z-10" />

              <img
                src="/wineImg4.jpg"
                alt="Wine Collection"
                className=" w-full
                  h-[350px]
                  sm:h-[450px]
                  md:h-[550px]
                  lg:h-full
                  object-cover
                  rounded-3xl
                  lg:rounded-none
                  shadow-2xl
                  lg:shadow-none"
                
              />
            </div>

          </div>
        </div>
      </div>
    </section>


<section className="bg-[#FAF8F5] py-14 px-2 sm:py-22">
  <div className="max-w-6xl mx-auto text-center">
    
    <div className="flex flex-col items-center justify-center mb-16">
      {/* <div className="w-8 h-[1px] bg-[#B59A6D] mb-4"></div> */}
      <h2 className="text-2xl sm:text-3xl font-serif text-red-400 tracking-[0.15em] uppercase">
        Why Choose Us
      </h2>
    </div>
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8">
      
      <div className="flex flex-col items-center text-center px-4">
        <div className="w-16 h-16 mb-6 flex items-center justify-center text-[#000]">
          <svg className="w-12 h-12 stroke-[1.2]" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
          </svg>
        </div>
        <h3 className="font-serif text-lg text-black tracking-wide mb-3">
          Premium Quality</h3>
        <p className="text-xs sm:text-sm text-[#7A7165] font-light leading-relaxed max-w-[240px]">
          Carefully selected from the best vineyards.
        </p>
      </div>
      <div className="flex flex-col items-center text-center px-4">
        <div className="w-16 h-16 mb-6 flex items-center justify-center text-[#000]">
          <svg className="w-12 h-12 stroke-[1.2]" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M12 21a9 9 0 100-18 9 9 0 000 18z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.04 12h17.92M12 3.04a18.3 18.3 0 00-4 8.96 18.3 18.3 0 004 8.96 18.3 18.3 0 004-8.96 18.3 18.3 0 00-4-8.96z" />
          </svg>
        </div>
        <h3 className="font-serif text-lg text-black tracking-wide mb-3">
          Worldwide Sourcing</h3>
        <p className="text-xs sm:text-sm text-[#7A7165] font-light leading-relaxed max-w-[240px]">
          Bringing you wines from around the globe.
        </p>
      </div>
      <div className="flex flex-col items-center text-center px-4">
        <div className="w-16 h-16 mb-6 flex items-center justify-center text-[#B59A6D]">
        
<svg 
  xmlns="http://www.w3.org/2000/svg" 
  fill="none" 
  viewBox="0 0 24 24" 
  stroke="currentColor" 
  className="w-12 h-12 stroke-[1.2] text-[#000]"
>
  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 12l10 10 10-10L12 2z" />
  <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v10M7 12h10" />
</svg>
        </div>
        <h3 className="font-serif text-lg text-black tracking-wide mb-3">Expertly Curated</h3>
        <p className="text-xs sm:text-sm text-[#7A7165] font-light leading-relaxed max-w-[240px]">
          Chosen by wine experts and sommeliers.
        </p>
      </div>

      <div className="flex flex-col items-center text-center px-4">
        <div className="w-16 h-16 mb-6 flex items-center justify-center text-[#000]">
          <svg className="w-12 h-12 stroke-[1.2]"
           fill="none" 
           viewBox="0 0 24 24" 
           stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM19.5 18.75a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 5.25h16.5M3.75 5.25l1.5 10.5h11.25l1.5-10.5M3.75 5.25H2.25m16.5 0h1.5m-1.5 0a2.25 2.25 0 012.25 2.25v6.75a2.25 2.25 0 01-2.25 2.25H18" />
          </svg>
        </div>
        <h3 className="font-serif text-lg text-black tracking-wide mb-3">Secure & Fast Delivery</h3>
        <p className="text-xs sm:text-sm text-[#7A7165] font-light leading-relaxed max-w-[240px]">
          Delivered to your doorstep with care.
        </p>
      </div>

    </div>
  </div>
</section>


<section className="bg-[#0A0908] text-white overflow-hidden w-full">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-stretch">
    
    <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-24 bg-[#0A0908] space-y-6">
      <span className="text-xs uppercase tracking-[0.25em] text-red-400 font-medium block">
        Crafted with Passion
      </span>
      
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif tracking-wide leading-tight uppercase text-white">
        A Story in <br className="hidden sm:inline" /> Every Bottle
      </h2>
      
      <div className="w-12 h-[1px] bg-[#B59A6D]/30 my-2"></div>
      
      <p className="text-white text-sm sm:text-base leading-relaxed font-light max-w-md">
        We believe wine is more than a drink, it's an experience, a memory, 
        a moment. From vine to glass, we bring stories worth sharing.
      </p>
      
      <div className="pt-4">
        <button className="border border-red text-red-400 hover:text-white hover:bg-[#B59A6D]/20 hover:border-[#B59A6D] px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-500">
          Learn Our Story
        </button>
      </div>
    </div>

    <div className="relative min-h-[350px] sm:min-h-[450px] md:min-h-full w-full">
      <img 
        src="/wineImg5.jpg"
        alt="Luxury wine tasting background" 
        className="w-full h-full object-cover absolute inset-0"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0908]/80 via-transparent to-transparent pointer-events-none"></div>
    </div>

  </div>
</section>
   </>
  );
}