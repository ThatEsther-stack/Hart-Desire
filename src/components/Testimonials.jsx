import React from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'; 

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Chinedu A.",
      quote: '"Excellent selection of wines and fast delivery. Highly recommended!"',
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      id: 2,
      name: "Bola T.",
      quote: '"The quality is top-notch and customer service is amazing. Will definitely order again."',
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
      id: 3,
      name: "Adeola M.",
      quote: '"My go-to store for all my wines and spirits. Always reliable!"',
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
    }
  ];

  return (
    <section id="Testimonials" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-zinc-900 bg-[#181818]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 w-full relative">
        
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-serif tracking-widest uppercase text-white">
            What Our Customers Say
          </h2>
          <div className="h-[1px] w-16 bg-red-400 mx-auto mt-4"></div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <button type="button" className="hidden sm:flex items-center justify-center p-2 rounded-full border border-zinc-800 bg-black/40 text-zinc-400 hover:text-[#C8A165] hover:border-[#C8A165] transition-all duration-300">
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full">
            {testimonials.map((review) => (
              <div 
                key={review.id} 
                className="bg-[#1C1C1C] border border-zinc-800/30 p-8 rounded-sm text-center flex flex-col items-center justify-between transition-all duration-300 hover:border-zinc-700"
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#C8A165] fill-[#C8A165]" />
                  ))}
                </div>

                <p className="text-sm text-zinc-400 font-light italic leading-relaxed tracking-wide mb-6 flex-grow max-w-xs">
                  {review.quote}
                </p>

                <div className="flex items-center space-x-3 mt-2">
                  <img src={review.avatar} alt={review.name} className="w-9 h-9 rounded-full object-cover border border-[#C8A165]/40" />
                  <span className="text-xs font-medium tracking-wider text-zinc-300 font-serif">— {review.name}</span>
                </div>
              </div>
            ))}
          </div>

          <button type="button" className="hidden sm:flex items-center justify-center p-2 rounded-full border border-zinc-800 bg-black/40 text-zinc-400 hover:text-[#C8A165] hover:border-[#C8A165] transition-all duration-300">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>  
  );
}